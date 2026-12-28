import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { access, mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { auditDesignScreen, auditDialogKeyboard, auditNavigationKeyboard, finalizeDesignAudit } from "./integrated-design-audit.mjs";
import { auditConditionalDesignStates } from "./design-state-fixtures.mjs";
import { auditCatalogJourney } from "./catalog-authenticated-journey.mjs";

const P11_BROWSER = process.env.P11_BROWSER;

const DESIGN_AUDIT = process.env.AUTH_TEST_DESIGN_AUDIT === "1";

const APP_URL = process.env.AUTH_TEST_APP_URL ?? "http://127.0.0.1:5173/";
const CDP_URL = process.env.AUTH_TEST_CDP_URL ?? "http://127.0.0.1:9223";
const MAILPIT_URL = process.env.AUTH_TEST_MAILPIT_URL ?? "http://127.0.0.1:55324";
for (const url of [APP_URL, MAILPIT_URL]) {
  assert.ok(["127.0.0.1", "localhost"].includes(new URL(url).hostname), "Auth tests must target local infrastructure only.");
}
const PASSWORD = "Local-test-password-123";
const UPDATED_PASSWORD = "Updated-local-password-456";
const EMAIL = `auth-test-${Date.now()}@example.test`;

const CHROME_CANDIDATES = [
  process.env.AUTH_TEST_CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function isCdpReady() {
  try {
    return (await fetch(`${CDP_URL}/json/version`)).ok;
  } catch {
    return false;
  }
}

async function ensureTestBrowser() {
  if (await isCdpReady()) return async () => {};

  let chromePath = null;
  for (const candidate of CHROME_CANDIDATES) {
    try {
      await access(candidate);
      chromePath = candidate;
      break;
    } catch {
      // Continue to the next platform path.
    }
  }
  if (!chromePath) {
    throw new Error(
      "Chrome was not found. Set AUTH_TEST_CHROME_PATH to run local auth integration.",
    );
  }

  const profileDirectory = await mkdtemp(join(tmpdir(), "caloriecheck-auth-"));
  const cdpPort = new URL(CDP_URL).port || "9222";
  const browser = spawn(
    chromePath,
    [
      "--headless=new",
      `--remote-debugging-port=${cdpPort}`,
      `--user-data-dir=${profileDirectory}`,
      "--disable-gpu",
      "--disable-breakpad",
      "--disable-crash-reporter",
      "--no-first-run",
      "about:blank",
    ],
    { stdio: "ignore" },
  );

  const deadline = Date.now() + 15_000;
  while (Date.now() < deadline && !(await isCdpReady())) await delay(100);
  if (!(await isCdpReady())) {
    browser.kill();
    throw new Error("Headless Chrome did not expose its test endpoint.");
  }

  return async () => {
    browser.kill();
    if (profileDirectory.startsWith(tmpdir())) {
      for (let attempt = 0; attempt < 20; attempt += 1) {
        try {
          await rm(profileDirectory, { recursive: true, force: true });
          break;
        } catch (error) {
          const retryableRemovalCodes = new Set(["EBUSY", "ENOTEMPTY", "EPERM"]);
          if (!retryableRemovalCodes.has(error.code) || attempt === 19) throw error;
          await delay(250);
        }
      }
    }
  };
}

async function createPage() {
  if (P11_BROWSER) {
    const { createPlaywrightPage } = await import("../helpers/playwright-page.mjs");
    return createPlaywrightPage({
      browserName: P11_BROWSER, appUrl: APP_URL,
      onCapture: async (page, name) => {
        if (DESIGN_AUDIT) await auditDesignScreen(page, name);
        if (DESIGN_AUDIT && !name.endsWith("failure") && await page.evaluate('Boolean(document.querySelector("dialog[open]"))')) {
          await auditDialogKeyboard(page, name);
        }
      },
    });
  }
  const response = await fetch(
    `${CDP_URL}/json/new?${encodeURIComponent(APP_URL)}`,
    { method: "PUT" },
  );
  if (!response.ok) throw new Error("Unable to create a Chrome test page.");
  const target = await response.json();
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });

  let commandId = 0;
  const pending = new Map();
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (!message.id || !pending.has(message.id)) return;
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(message.error.message));
    else resolve(message.result);
  });

  function send(method, params = {}) {
    commandId += 1;
    return new Promise((resolve, reject) => {
      pending.set(commandId, { resolve, reject });
      socket.send(JSON.stringify({ id: commandId, method, params }));
    });
  }

  async function evaluate(expression) {
    const result = await send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (result.exceptionDetails) {
      throw new Error(result.exceptionDetails.text ?? "Browser evaluation failed.");
    }
    return result.result.value;
  }

  async function callFunction(functionDeclaration, args = []) {
    assert.equal(typeof functionDeclaration, "function", "Pass a function and data arguments, not generated code.");
    const globalObject = await send("Runtime.evaluate", {
      expression: "globalThis",
    });
    const objectId = globalObject.result.objectId;
    if (!objectId) {
      throw new Error("Browser global object was unavailable.");
    }

    try {
      const result = await send("Runtime.callFunctionOn", {
        objectId,
        functionDeclaration: String(functionDeclaration),
        arguments: args.map((value) => ({ value })),
        awaitPromise: true,
        returnByValue: true,
      });
      if (result.exceptionDetails) {
        throw new Error(result.exceptionDetails.text ?? "Browser function call failed.");
      }
      return result.result.value;
    } finally {
      await send("Runtime.releaseObject", { objectId });
    }
  }

  async function waitFor(expression, message, timeout = 10_000) {
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
      if (await evaluate(expression)) return;
      await delay(100);
    }
    throw new Error(message);
  }

  async function waitForFunction(
    functionDeclaration,
    args,
    message,
    timeout = 10_000,
  ) {
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
      if (await callFunction(functionDeclaration, args)) return;
      await delay(100);
    }
    throw new Error(message);
  }

  async function navigate(url) {
    await send("Page.navigate", { url });
    await waitFor(
      "document.readyState === 'complete'",
      `Page did not finish loading: ${url}`,
    );
  }

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await waitFor(
    "document.readyState === 'complete'",
    "Initial application page did not load.",
  );

  const page = {
    callFunction,
    activate: () => send("Page.bringToFront"),
    capture: async (name) => {
      if (DESIGN_AUDIT) await auditDesignScreen(page, name);
      if (DESIGN_AUDIT && !name.endsWith('failure') && await evaluate('Boolean(document.querySelector("dialog[open]"))')) {
        await auditDialogKeyboard(page, name);
      }
      await callFunction(async function () {
        await Promise.all(document.getAnimations().filter(animation => animation.effect?.getTiming().iterations !== Infinity).map(animation => animation.finished.catch(() => {})));
        return true;
      });
      await mkdir('.vercel/navigation-review', { recursive: true });
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      await writeFile(`.vercel/navigation-review/${name}.png`, Buffer.from(shot.data, 'base64'));
    },
    close: async () => {
      socket.close();
      await fetch(`${CDP_URL}/json/close/${target.id}`);
    },
    evaluate,
    navigate,
    pressKey: async (key, shift = false) => {
      const windowsVirtualKeyCode = { Tab: 9, Escape: 27, Enter: 13 }[key];
      for (const type of ["rawKeyDown", "keyUp"]) {
        await send("Input.dispatchKeyEvent", { type, key, code: key, windowsVirtualKeyCode, modifiers: shift ? 8 : 0 });
      }
    },
    setReducedMotion: (reduce) => send("Emulation.setEmulatedMedia", {
      features: reduce ? [{ name: "prefers-reduced-motion", value: "reduce" }] : [],
    }),
    pressEnter: async () => {
      await send("Input.dispatchKeyEvent", {
        type: "rawKeyDown",
        key: "Enter",
        code: "Enter",
        windowsVirtualKeyCode: 13,
        nativeVirtualKeyCode: 13,
      });
      await send("Input.dispatchKeyEvent", {
        type: "char",
        key: "Enter",
        code: "Enter",
        text: "\r",
        unmodifiedText: "\r",
        windowsVirtualKeyCode: 13,
        nativeVirtualKeyCode: 13,
      });
      await send("Input.dispatchKeyEvent", {
        type: "keyUp",
        key: "Enter",
        code: "Enter",
        windowsVirtualKeyCode: 13,
        nativeVirtualKeyCode: 13,
      });
    },
    setViewport: async (width, height) => {
      await send("Emulation.setDeviceMetricsOverride", {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: width < 768,
      });
    },
    waitFor,
    waitForFunction,
  };
  return page;
}

async function setForm(page, values) {
  await page.callFunction(
    function (values) {
    for (const [selector, value] of Object.entries(values)) {
      const field = document.querySelector(selector);
      if (!field) throw new Error('Missing field: ' + selector);
      field.value = value;
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
    }
    return true;
  },
    [values],
  );
}

async function click(page, selector) {
  const authView = await page.callFunction(
    function (selector) {
    const element = document.querySelector(selector);
    if (!element) throw new Error('Missing element: ' + selector);
    element.click();
    return element.dataset.authView ?? null;
  },
    [selector],
  );
  if(DESIGN_AUDIT && ['login','signup','forgot'].includes(authView)) {
    await page.capture(`d6-auth-${authView==='forgot'?'forgot-password':authView}`);
  }
}

async function waitForVisible(page, selector, timeout = 10_000) {
  await page.waitForFunction(
    function (selector) {
      const element = document.querySelector(selector);
      return Boolean(element && !element.closest("[hidden]") && element.getClientRects().length);
    },
    [selector],
    `Expected visible element: ${selector}`,
    timeout,
  );
  if (DESIGN_AUDIT && /^#auth-[a-z-]+$/.test(selector)) {
    await page.capture(`d6-${selector.slice(1)}`);
  }
}

async function waitForMail(recipient, subjectPattern, afterId = null) {
  const deadline = Date.now() + 10_000;
  while (Date.now() < deadline) {
    const response = await fetch(`${MAILPIT_URL}/api/v1/messages`);
    const mailbox = await response.json();
    const message = mailbox.messages.find((candidate) => {
      const recipients = candidate.To ?? candidate.to ?? [];
      const addresses = recipients.map((item) => item.Address ?? item.address);
      const subject = candidate.Subject ?? candidate.subject ?? "";
      const id = candidate.ID ?? candidate.Id ?? candidate.id;
      return (
        addresses.includes(recipient) &&
        subjectPattern.test(subject) &&
        (!afterId || id !== afterId)
      );
    });

    if (message) {
      const id = message.ID ?? message.Id ?? message.id;
      const detailResponse = await fetch(`${MAILPIT_URL}/api/v1/message/${id}`);
      return { id, detail: await detailResponse.json() };
    }
    await delay(150);
  }
  throw new Error(`Expected local email was not captured for ${recipient}.`);
}

function getFirstHttpLink(message) {
  const content = [
    message.HTML,
    message.Html,
    message.html,
    message.Text,
    message.text,
  ]
    .filter(Boolean)
    .join("\n")
    .replaceAll("&amp;", "&");
  const match = content.match(/https?:\/\/[^\s"'<>]+/);
  if (!match) throw new Error("The captured email did not contain an HTTP link.");
  return match[0];
}

async function run() {
  const page = await createPage();
  try {
    await page.navigate(APP_URL);
    await page.evaluate("localStorage.clear(); true");
    await page.navigate(`${APP_URL}?view=settings`);
    await waitForVisible(page, "#auth-signed-out");
    assert.equal(await page.evaluate("document.querySelector('#private-shell').hidden && document.querySelector('#primary-navigation').hidden"), true);
    assert.equal(await page.evaluate("document.querySelector('#protected-app').hidden"), true);
    assert.equal(
      await page.evaluate("document.documentElement.scrollWidth === document.documentElement.clientWidth"),
      true,
    );

    await page.evaluate("document.querySelector('[data-auth-view=signup]').focus()");
    await page.pressEnter();
    await waitForVisible(page, "#auth-signup");
    await page.waitFor(
      "document.activeElement.id === 'signup-heading'",
      "Signup view did not move focus to its heading.",
    );
    await setForm(page, {
      "#signup-email": "invalid",
      "#signup-password": PASSWORD,
      "#signup-password-confirmation": PASSWORD,
    });
    await click(page, "#signup-submit");
    await page.waitFor(
      "document.activeElement.id === 'signup-email' && !document.querySelector('#signup-error').hidden",
      "Signup validation did not focus and announce the invalid email.",
    );
    await setForm(page, {
      "#signup-email": EMAIL,
      "#signup-password": PASSWORD,
      "#signup-password-confirmation": PASSWORD,
    });
    await click(page, "#signup-submit");
    await waitForVisible(page, "#auth-verification-pending");
    assert.equal(await page.evaluate("document.querySelector('#protected-app').hidden"), true);

    const confirmationMail = await waitForMail(EMAIL, /confirm/i);
    await page.navigate(getFirstHttpLink(confirmationMail.detail));
    await waitForVisible(page, "#protected-app", 15_000);
    await waitForVisible(page, "#profile-onboarding", 15_000);
    assert.equal(await page.evaluate("document.querySelector('#auth-main').hidden"), true);
    assert.equal(await page.evaluate("document.querySelector('#app').hidden"), true);
    assert.equal(await page.evaluate("document.querySelector('#primary-navigation').hidden"), true);
    await page.navigate(`${APP_URL}?view=week`);
    await waitForVisible(page, '#profile-onboarding', 15_000);
    assert.equal(await page.evaluate('document.querySelector("#private-shell").hidden && document.querySelector("#primary-navigation").hidden'), true);

    assert.equal(
      await page.evaluate("document.querySelectorAll('main:not([hidden])').length"),
      1,
    );
    assert.equal(
      await page.evaluate(`(() => {
        const ids = [...document.querySelectorAll('[id]')].map((element) => element.id);
        return ids.length === new Set(ids).size;
      })()`),
      true,
    );
    assert.equal(
      await page.evaluate(`[
        ...document.querySelectorAll('#profile-onboarding label[for]')
      ].every((label) => document.getElementById(label.htmlFor))`),
      true,
    );
    assert.equal(
      await page.evaluate("document.documentElement.scrollWidth === document.documentElement.clientWidth"),
      true,
    );
    assert.equal(
      await page.evaluate(`[...document.querySelectorAll('button')]
        .filter((button) => !button.closest('[hidden]'))
        .every((button) => button.getBoundingClientRect().height >= 44)`),
      true,
    );
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [768, 1024],
      [1280, 800],
    ]) {
      await page.setViewport(width, height);
      assert.equal(
        await page.evaluate("document.documentElement.scrollWidth === document.documentElement.clientWidth"),
        true,
        `Onboarding overflowed at ${width}x${height}`,
      );
      assert.equal(
        await page.evaluate(`[
          ...document.querySelectorAll('button, input, select')
        ].filter((control) => !control.closest('[hidden]') && control.type !== 'hidden')
          .every((control) => {
            const target = ['radio', 'checkbox'].includes(control.type)
              ? control.closest('label')
              : control;
            const rect = target.getBoundingClientRect();
            return rect.height >= 44 && rect.width >= 44;
          })`),
        true,
        `Onboarding touch targets were too small at ${width}x${height}`,
      );
    }
    await page.setViewport(390, 844);

    await page.evaluate(`(() => {
      const original = window.fetch;
      window.__onboardingAttempts = 0;
      window.__failOnboardingOnce = true;
      window.fetch = async (...args) => {
        const url = typeof args[0] === 'string' ? args[0] : args[0].url;
        if (url.includes('/rpc/complete_profile_onboarding')) {
          window.__onboardingAttempts++;
          if (window.__failOnboardingOnce) { window.__failOnboardingOnce = false; throw new TypeError('Controlled local test failure'); }
        }
        return original(...args);
      };
      return true;
    })()`);
    assert.equal(await page.evaluate("document.querySelector('#profile-submit').disabled"), true);
    await page.evaluate("document.querySelector('#profile-onboarding-form').requestSubmit(); true");
    assert.equal(await page.evaluate("document.querySelector('#primary-navigation').hidden"), true);
    await setForm(page, { "#profile-display-name": "Local Test User", "#profile-date-of-birth": "1990-01-01" });
    await click(page, "#profile-equation-sex-female");
    async function verifyPrimaryReflow(name) {
      for (const [width, height] of [[320, 568], [390, 844], [768, 1024], [1280, 800]]) {
        await page.setViewport(width, height);
        assert.equal(await page.evaluate('document.documentElement.scrollWidth <= innerWidth'), true, `${name} overflow at ${width}`);
        assert.equal(await page.evaluate('[...document.querySelectorAll("dialog[open]")].every(dialog => dialog.scrollWidth <= dialog.clientWidth + 1)'), true, `${name} dialog overflow at ${width}`);
      }
      await page.setViewport(390, 844);
      await page.evaluate('document.documentElement.style.fontSize = "32px"; true');
      await page.callFunction(async function () { await new Promise(requestAnimationFrame); await new Promise(requestAnimationFrame); });
      const reflow = await page.evaluate('({width:innerWidth, scroll:document.documentElement.scrollWidth})');
      assert.ok(reflow.scroll <= reflow.width, `${name} overflow at 200% text scaling: ${JSON.stringify(reflow)}`);
      await page.evaluate('document.documentElement.style.fontSize = ""; true');
    }
    await verifyPrimaryReflow('onboarding-1');
    await page.capture('d4-onboarding-1');
    assert.equal(await page.evaluate("document.querySelector('#profile-submit').disabled"), true);
    await click(page, '#profile-continue');
    await waitForVisible(page, '#profile-height-cm');
    assert.equal(await page.evaluate("document.querySelector('#profile-continue').disabled"), true);
    await setForm(page, { '#profile-height-cm': '165', '#profile-weight-kg': '63' });
    await click(page, '#profile-back');
    assert.equal(await page.evaluate("document.querySelector('#profile-display-name').value"), 'Local Test User');
    await click(page, '#profile-continue');
    await setForm(page, { '#profile-height-cm': '' });
    assert.equal(await page.evaluate("document.querySelector('#profile-continue').disabled"), true);
    await setForm(page, { '#profile-height-cm': '165' });
    await verifyPrimaryReflow('d4-onboarding-2');
    await page.capture('d4-onboarding-2');
    await click(page, '#profile-continue');
    await click(page, '#profile-activity-low-active');
    await verifyPrimaryReflow('d4-onboarding-3');
    await page.capture('d4-onboarding-3');
    await click(page, '#profile-continue');
    await setForm(page, { '#profile-timezone': 'Asia/Manila' });
    assert.equal(await page.evaluate("document.querySelector('#profile-continue').disabled"), true);
    await click(page, '#profile-life-stage-confirmation');
    assert.equal(await page.evaluate("document.querySelector('#profile-continue').disabled"), false);
    await click(page, '#profile-life-stage-confirmation');
    assert.equal(await page.evaluate("document.querySelector('#profile-continue').disabled"), true);
    await click(page, '#profile-life-stage-confirmation');
    for (const goal of ['lose', 'gain']) {
      await click(page, `#profile-goal-${goal}`);
      assert.equal(await page.evaluate("document.querySelector('#profile-continue').disabled"), true);
      await click(page, '#profile-directional-safety-confirmation');
      assert.equal(await page.evaluate("document.querySelector('#profile-continue').disabled"), false);
      await click(page, '#profile-directional-safety-confirmation');
    }
    await click(page, '#profile-goal-maintain');
    await verifyPrimaryReflow('d4-onboarding-4');
    await page.capture('d4-onboarding-4');
    await click(page, '#profile-continue');
    await waitForVisible(page, '#profile-review-heading');
    assert.equal(await page.evaluate("document.querySelector('#profile-submit').disabled"), false);
    assert.equal(await page.evaluate("document.querySelector('#profile-review-estimate').textContent.includes('kcal / day')"), true);
    assert.equal(await page.evaluate("document.querySelector('#primary-navigation').hidden"), true);
    await verifyPrimaryReflow('d4-onboarding-5');
    await page.capture('d4-onboarding-5');
    await click(page, '#profile-back');
    await click(page, '#profile-life-stage-confirmation');
    assert.equal(await page.evaluate("document.querySelector('#profile-submit').disabled"), true);
    await click(page, '#profile-life-stage-confirmation');
    await click(page, '#profile-continue');
    assert.equal(await page.evaluate('window.__onboardingAttempts'), 0);
    await click(page, '#profile-submit');
    await waitForVisible(page, '#profile-error-message');
    assert.equal(await page.evaluate('window.__onboardingAttempts'), 1);
    assert.equal(await page.evaluate('document.querySelector("#profile-review-estimate").textContent.includes("kcal / day")'), true);
    assert.equal(await page.evaluate('document.querySelector("#profile-submit").disabled'), false);
    await click(page, '#profile-submit');
    await waitForVisible(page, "#destination-week", 15_000);
    assert.equal(await page.evaluate('document.querySelector("#primary-navigation [aria-current=page]").dataset.navigate'), 'week');
    await click(page, '#primary-navigation [data-navigate="today"]');
    await waitForVisible(page, "#profile-home", 15_000);
    await waitForVisible(page, "#private-shell");
    assert.equal(await page.evaluate("document.querySelector('#primary-navigation [aria-current=page]').dataset.navigate"), "today");
    assert.equal(
      await page.evaluate("document.querySelectorAll('main:not([hidden])').length"),
      1,
    );
    assert.match(
      await page.evaluate("document.querySelector('#profile-home-greeting').textContent"),
      /^Good (morning|afternoon|evening), Local Test User$/,
    );
    assert.equal(
      await page.evaluate("Number(document.querySelector('#profile-home-target').textContent.replaceAll(',', '')) > 0"),
      true,
    );
    await waitForVisible(page, "#daily-tracker");
    await page.waitFor(
      "!document.querySelector('#daily-content').hidden && !document.querySelector('#daily-empty').hidden",
      "The daily tracker did not render its empty-day state.",
    );
    assert.notEqual(
      await page.evaluate("document.querySelector('#daily-target').textContent"),
      "Not available",
    );
    assert.equal(
      await page.evaluate("document.querySelector('#daily-next').disabled && document.querySelector('#daily-today').disabled"),
      true,
    );
    await page.evaluate(`(() => {
      const original = window.fetch;
      window.__failDayOnce = true;
      window.fetch = async (...args) => {
        const url = typeof args[0] === 'string' ? args[0] : args[0].url;
        if (url.includes('/rest/v1/food_logs') && window.__failDayOnce) {
          window.__failDayOnce = false;
          return new Response(JSON.stringify({ code: 'LOCAL_TEST_FAILURE', message: 'Controlled local day failure' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
        }
        return original(...args);
      };
      return true;
    })()`);
    await click(page, '#daily-previous');
    await waitForVisible(page, '#daily-error');
    await page.capture('d4-daily-error');
    await click(page, '#daily-retry');
    await waitForVisible(page, '#daily-content');
    assert.equal(await page.evaluate('document.querySelector("#daily-target").textContent'), 'Not available');
    assert.equal(await page.evaluate('document.querySelector("#daily-meter-group").hidden'), true);
    await page.capture('d4-missing-target');
    await click(page, '#daily-today');
    await waitForVisible(page, '#daily-content');
    await click(page, '[data-navigate="week"]');
    await waitForVisible(page, "#weekly-tracker");
    await page.waitFor(
      "!document.querySelector('#weekly-content').hidden && document.querySelectorAll('#weekly-day-list > li').length === 7",
      "The weekly tracker did not render seven local dates.",
    );
    assert.notEqual(
      await page.evaluate("document.querySelector('#weekly-average-target').textContent"),
      "Not available",
    );
    assert.equal(
      await page.evaluate("document.querySelector('#weekly-next').disabled && document.querySelector('#weekly-current').disabled"),
      true,
    );
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [768, 1024],
      [1280, 800],
    ]) {
      await page.setViewport(width, height);
      await page.waitFor("document.documentElement.scrollWidth === document.documentElement.clientWidth",
        `The weekly tracker overflowed at ${width}x${height}`);
      await click(page, '[data-navigate="today"]');
      assert.ok(await page.evaluate("document.documentElement.scrollWidth <= innerWidth"), "Today overflow");
      assert.equal(
        await page.evaluate(`[
          ...document.querySelectorAll('#daily-tracker button, #daily-tracker input:not(.date-face:not([hidden]) + input), #daily-tracker a.button')
        ].filter((control) => !control.closest('[hidden]') && control.getClientRects().length > 0)
          .every((control) => {
            const rect = control.getBoundingClientRect();
            return rect.height >= 44 && rect.width >= 44;
          })`),
        true,
        `The daily tracker touch targets were too small at ${width}x${height}`,
      );
      await click(page, '[data-navigate="week"]');
      assert.equal(
        await page.evaluate(`[
          ...document.querySelectorAll('#weekly-tracker button')
        ].filter((control) => !control.closest('[hidden]') && control.getClientRects().length > 0)
          .every((control) => {
            const rect = control.getBoundingClientRect();
            // Preserve seven dates at narrow widths per V2_MOBILE_UI_REDESIGN_REVIEW.
            // Each selectable date also has a separate full-size day button.
            if (control.matches(".column") && control.parentElement.clientWidth < 7 * 44) {
              const label = control.getAttribute("aria-label");
              return rect.width >= 32 && rect.height >= 100 && (control.disabled ||
                [...document.querySelectorAll("#weekly-day-list .open-day")].some(day =>
                  day.getAttribute("aria-label") === label && day.getBoundingClientRect().width >= 44));
            }
            return rect.height >= 44 && rect.width >= 44;
          })`),
        true,
        `The weekly tracker touch targets were too small at ${width}x${height}`,
      );
    }
    await page.setViewport(390, 844);

    // The native date input is clipped only when the replacement button is active.
    await click(page, '#primary-navigation [data-navigate="today"]');
    assert.ok(await page.evaluate("document.querySelector('.date-face:not([hidden]), #daily-date').getBoundingClientRect().width >= 44"));
    // The destination shell is independent of calculator state and data loads.
    for (const [width, height] of [[320, 568], [390, 844], [768, 1024], [1280, 800]]) {
      await page.setViewport(width, height);
      for (const destination of ['today', 'analyze', 'week', 'settings']) {
        await click(page, `#primary-navigation [data-navigate="${destination}"]`);
        await page.waitForFunction(function (expected) {
          return document.querySelector('#primary-navigation [aria-current="page"]').dataset.navigate === expected
            && !document.querySelector('#destination-' + expected).hidden;
        }, [destination], 'Navigation did not activate its destination.');
        await page.waitForFunction(function (expected) {
          return document.activeElement.id === (expected === 'settings' ? 'settings-heading' : 'destination-title');
        }, [destination], 'Destination heading focus was not restored.');
        assert.equal(await page.evaluate('document.querySelectorAll("[data-destination]:not([hidden])").length'), 1);
        assert.equal(await page.evaluate('document.documentElement.scrollWidth <= innerWidth'), true, `${destination} overflow at ${width}`);
        assert.equal(await page.evaluate('[...document.querySelectorAll("#primary-navigation a")].every(el => { const r = el.getBoundingClientRect(); return r.width >= 44 && r.height >= 44; })'), true);
        assert.equal(await page.evaluate('document.querySelector("#skip-app").hash'), '#destination-title');
        assert.equal(await page.evaluate('document.querySelectorAll("main:not([hidden])").length'), 1);
        assert.equal(await page.evaluate('Object.keys(history.state).join()'), 'view');
        if (destination === 'today' && width === 320) {
          assert.equal(await page.evaluate('document.querySelector("#daily-calories").getBoundingClientRect().bottom < document.querySelector("#primary-navigation").getBoundingClientRect().top'), true, 'Consumed calories should be visible in the small-phone first view.');
          assert.equal(await page.evaluate('parseFloat(getComputedStyle(document.querySelector("#daily-calories")).fontSize) > parseFloat(getComputedStyle(document.querySelector("#daily-target")).fontSize)'), true);
        }

        if (width === 390 || width === 1280) await page.capture(`${destination}-${width}`);
      }
    }
    await page.setViewport(390, 844);
    if (DESIGN_AUDIT) await auditNavigationKeyboard(page);
    await click(page, '#primary-navigation [data-navigate="today"]');
    await click(page, '#primary-navigation [data-navigate="analyze"]');
    await setForm(page, { '#food-query': '150g grilled chicken breast' });
    await click(page, '#analyze-food-button');
    await waitForVisible(page, '#state-success');
    const caloriesBeforeNavigation = await page.evaluate('document.querySelector("#result-calories").value');
    await page.evaluate('history.back(); true');
    await page.waitFor('document.querySelector("#primary-navigation [aria-current=page]").dataset.navigate === "today"', 'Back did not restore Today.');
    await page.evaluate('history.forward(); true');
    await page.waitFor('document.querySelector("#primary-navigation [aria-current=page]").dataset.navigate === "analyze"', 'Forward did not restore Analyze.');
    assert.equal(await page.evaluate('document.activeElement.id'), 'destination-title');
    assert.equal(await page.evaluate('document.querySelector("#result-calories").value'), caloriesBeforeNavigation);
    await waitForVisible(page, '#state-success');
    await page.navigate(`${APP_URL}?view=week`);
    await waitForVisible(page, '#destination-week', 15000);
    assert.equal(await page.evaluate('document.querySelector("#primary-navigation [aria-current=page]").dataset.navigate'), 'week');
    // Real keyboard activation uses the same semantic destination link.
    await page.evaluate('document.querySelector("#primary-navigation [data-navigate=analyze]").focus(); true');
    await page.pressEnter();
    await waitForVisible(page, '#destination-analyze');
    await page.navigate(`${APP_URL}?view=unsupported`);
    await waitForVisible(page, '#destination-today', 15000);
    assert.equal(await page.evaluate('new URL(location.href).searchParams.get("view")'), 'today');

    await click(page, '#primary-navigation [data-navigate="settings"]');
    await waitForVisible(page, "#settings-panel");
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [768, 1024],
      [1280, 800],
    ]) {
      await page.setViewport(width, height);
      assert.equal(
        await page.evaluate("document.documentElement.scrollWidth === document.documentElement.clientWidth"),
        true,
        `Settings overflowed at ${width}x${height}`,
      );
      assert.equal(
        await page.evaluate(`[...document.querySelectorAll('#settings-panel button, #settings-panel input')]
          .filter((control) => !control.closest('[hidden]') && control.getClientRects().length > 0)
          .every((control) => {
            const target = ['radio', 'checkbox'].includes(control.type)
              ? control.closest('label')
              : control;
            const rect = target.getBoundingClientRect();
            return rect.height >= 44 && rect.width >= 44;
          })`),
        true,
        `Settings touch targets were too small at ${width}x${height}`,
      );
    }
    await page.setViewport(390, 844);
    async function reviewChange(field, change) {
      await click(page, `[data-setting="${field}"]`);
      await change();
      await click(page, "#settings-profile-submit");
      await waitForVisible(page, "#pending-edits");
      await click(page, "#pending-edits .button--primary");
      assert.ok(await page.evaluate("document.querySelector('#settings-profile-submit').disabled"));
    }

    async function confirmChange(goal) {
      await click(page, "#settings-life-stage-confirmation");
      if (goal !== "Maintain Weight") {
        assert.ok(await page.evaluate("document.querySelector('#settings-profile-submit').disabled"));
        await click(page, "#settings-directional-safety-confirmation");
      }
      await click(page, "#settings-profile-submit");
      await page.waitForFunction(function(expected) {
        return !document.querySelector("#edit-sheet").open &&
          document.querySelector("#pending-edits").hidden &&
          document.querySelector("#profile-home-goal").textContent === expected;
      }, [goal], "Target change did not complete.");
    }

    await click(page, "#edit-profile");
    await setForm(page, { "#settings-display-name": "Updated Local User" });
    await click(page, "#settings-profile-submit");
    await page.waitFor(
      "!document.querySelector('#edit-sheet').open && document.querySelector('#profile-home-greeting').textContent.endsWith(', Updated Local User')",
      "Name-only settings update did not complete.",
      15_000,
    );
    await reviewChange("weightKg", () => setForm(page, { "#settings-weight-kg": "64" }));
    await confirmChange("Maintain Weight");
    const maintenanceTarget = Number(
      await page.evaluate(
        "document.querySelector('#profile-home-target').textContent.replaceAll(',', '')",
      ),
    );

    await click(page, '[data-setting="estimates"]');
    await waitForVisible(page, 'dialog[open][aria-label="About calorie estimates"]');
    await click(page, 'dialog[open].sheet button:last-child');
    await reviewChange("goalType", () => click(page, "#settings-goal-lose"));
    await confirmChange("Lose Weight");
    const loseTarget = Number(
      await page.evaluate(
        "document.querySelector('#profile-home-target').textContent.replaceAll(',', '')",
      ),
    );
    assert.equal(loseTarget < maintenanceTarget, true);

    await reviewChange("goalType", () => click(page, "#settings-goal-gain"));
    assert.ok(await page.evaluate(
      "!document.querySelector('#settings-life-stage-confirmation').checked && !document.querySelector('#settings-directional-safety-confirmation').checked",
    ));
    await confirmChange("Gain Weight");
    const gainTarget = Number(
      await page.evaluate(
        "document.querySelector('#profile-home-target').textContent.replaceAll(',', '')",
      ),
    );
    assert.equal(gainTarget > maintenanceTarget, true);

    // D5: real owner history, name-only preservation, failure/retry and management layouts.
    await click(page, '#primary-navigation [data-navigate="settings"]');
    assert.equal(await page.evaluate('document.querySelector("#settings-current-target").textContent.includes("kcal/day")'), true);
    await click(page, '#target-history-toggle');
    await page.waitFor('document.querySelectorAll("#target-history-list > li").length === 4', 'History did not show onboarding, measurement, Lose and Gain targets.');
    assert.equal(await page.evaluate('document.querySelector("#target-history-list li").textContent.includes("Gain Weight")'), true);
    await verifyPrimaryReflow('d5-settings-history');
    await page.capture('d5-settings-history');
    await click(page, '#target-history-toggle');
    await page.waitFor('document.querySelector("#target-history").hidden', 'History did not close before editing.');
    await click(page, '#edit-profile');
    await setForm(page, { '#settings-display-name': '' });
    assert.equal(await page.evaluate('document.querySelector("#settings-profile-submit").disabled'), true);
    await setForm(page, { '#settings-display-name': 'Renamed Local Reviewer' });
    assert.equal(await page.evaluate('document.querySelector("#settings-profile-submit").disabled'), false);
    await page.evaluate(`(() => {
      const original = window.fetch;
      window.__d5FailSettingsOnce = true;
      window.fetch = async (...args) => {
        const url = typeof args[0] === 'string' ? args[0] : args[0].url;
        if (url.includes('/rpc/update_profile_settings') && window.__d5FailSettingsOnce) {
          window.__d5FailSettingsOnce = false; throw new TypeError('Controlled local failure');
        }
        return original(...args);
      };
      return true;
    })()`);
    await click(page, '#settings-profile-submit');
    await waitForVisible(page, '#settings-profile-error');
    assert.equal(await page.evaluate('document.querySelector("#settings-display-name").value'), 'Renamed Local Reviewer');
    await page.capture('d5-settings-error');
    await click(page, '#settings-profile-submit');
    await page.waitFor('!document.querySelector("#edit-sheet").open && !document.querySelector("#private-shell").hidden && document.querySelector("#profile-home-greeting").textContent.includes("Renamed Local Reviewer")', 'Name-only retry did not finish reloading the profile.');
    await click(page, '#target-history-toggle');
    await page.waitFor('document.querySelectorAll("#target-history-list > li").length === 4', 'Name-only edit changed target history.');
    await click(page, '#target-history-toggle');
    await page.evaluate(`(() => {
      const original = window.fetch;
      window.__d5FailHistoryOnce = true;
      window.fetch = async (...args) => {
        const url = new URL(typeof args[0] === 'string' ? args[0] : args[0].url);
        if (url.pathname.endsWith('/calorie_targets') && url.searchParams.get('order')?.includes('id.desc') && window.__d5FailHistoryOnce) {
          window.__d5FailHistoryOnce = false;
          return new Response(JSON.stringify({code:'LOCAL_TEST_FAILURE'}), {status:400, headers:{'Content-Type':'application/json'}});
        }
        return original(...args);
      };
      return true;
    })()`);
    await click(page, '#target-history-toggle');
    await waitForVisible(page, '#target-history-retry');
    assert.equal(await page.evaluate('document.querySelectorAll("#target-history-list > li").length'), 0);
    await page.capture('d5-history-error');
    await click(page, '#target-history-retry');
    await page.waitFor('document.querySelectorAll("#target-history-list > li").length === 4', 'Target history retry did not recover.');
    await reviewChange('weightKg', () => setForm(page, {'#settings-weight-kg': '75'}));
    assert.equal(await page.evaluate('document.querySelector("#settings-profile-submit").disabled'), true);
    // Navigation preserves the in-memory settings draft; refresh restores canonical data.
    await click(page, '#cancel-field');
    await click(page, '#primary-navigation [data-navigate="today"]');
    await click(page, '#primary-navigation [data-navigate="settings"]');
    await waitForVisible(page, '#pending-edits');
    await page.navigate(APP_URL + '?view=settings');
    await waitForVisible(page, '#settings-panel', 15000);
    assert.ok(await page.evaluate("document.querySelector('#pending-edits').hidden"));
    assert.match(await page.evaluate("document.querySelector('[data-setting=weightKg]').textContent"), /64 kg/);


    await click(page, '[data-navigate="analyze"]');
    // D4 calculator state matrix, real UI controls and unchanged domain behavior.
    await click(page, '#analyze-food-button');
    await waitForVisible(page, '#food-query-error');
    await setForm(page, { '#food-query': 'chicken' });
    const analyzing = await page.evaluate('document.querySelector("#food-search-form").requestSubmit(); document.querySelector("#app").dataset.appState');
    assert.equal(analyzing, 'ANALYZING');
    await waitForVisible(page, '#state-ambiguous');
    await verifyPrimaryReflow('d4-matches');
    await page.capture('d4-matches');
    await click(page, '#match-list button');
    await waitForVisible(page, '#state-needs-amount');
    await verifyPrimaryReflow('d4-needs-amount');
    await page.capture('d4-needs-amount');
    await setForm(page, { '#needs-amount-value': '0' });
    await waitForVisible(page, '#needs-amount-error');
    assert.equal(await page.evaluate('document.querySelector("#needs-amount-form button[type=submit]").disabled'), true);
    await setForm(page, { '#needs-amount-value': '150' });
    await click(page, '#needs-amount-form button[type=submit]');
    await waitForVisible(page, '#state-success');
    assert.equal(await page.evaluate('document.querySelector("#result-sugar").textContent'), '0 g');
    assert.equal(await page.evaluate('document.querySelector("#result-missing-note").hidden'), true);
    await click(page, '#increase-serving');
    assert.equal(await page.evaluate('document.querySelector("#serving-adjustment").value'), '160');
    await click(page, '#decrease-serving');
    assert.equal(await page.evaluate('document.querySelector("#serving-adjustment").value'), '150');
    await setForm(page, { '#serving-adjustment': '0' });
    await waitForVisible(page, '#serving-adjustment-error');
    assert.equal(await page.evaluate('document.querySelector("#serving-adjustment").value'), '0');
    assert.equal(await page.evaluate('document.querySelector("#add-to-log").disabled'), true);
    await setForm(page, { '#serving-adjustment': '150' });
    assert.equal(await page.evaluate('document.querySelector("#add-to-log").disabled'), false);
    await verifyPrimaryReflow('d4-result');
    await page.capture('d4-result');
    await click(page, '#analyze-another');
    await setForm(page, { '#food-query': '0g rice' });
    await waitForVisible(page, '#food-query-error');
    assert.equal(await page.evaluate('document.querySelector("#analyze-food-button").disabled'), true);
    for (const [query, state, recovery] of [
      ['150g unknownfoodxyz', 'not-found', '#try-another-search'],
      ['1..5g rice', 'invalid', '#edit-invalid-search'],
    ]) {
      await setForm(page, { '#food-query': query });
      await click(page, '#analyze-food-button');
      await waitForVisible(page, '#state-' + state);
      await page.capture('d4-' + state);
      await click(page, recovery);
      await waitForVisible(page, '#state-idle');
    }
    await setForm(page, { '#food-query': '250ml whole milk' });
    await click(page, '#analyze-food-button');
    await waitForVisible(page, '#state-success');
    assert.equal(await page.evaluate('document.querySelector("#serving-adjustment-unit").textContent'), 'mL');
    await click(page, '#increase-serving');
    assert.equal(await page.evaluate('document.querySelector("#serving-adjustment").value'), '260');
    await click(page, '#analyze-another');
    await page.evaluate('document.querySelector(".advanced-input").open = true; true');
    await setForm(page, { '#advanced-food': 'cooked white rice', '#advanced-amount': '1', '#advanced-unit': 'cups' });
    await click(page, '#advanced-analyze-button');
    await waitForVisible(page, '#state-success');
    assert.equal(await page.evaluate('document.querySelector("#result-calories").value'), '204');
    await click(page, '#analyze-another');
    await setForm(page, { "#food-query": "1 cup cooked white rice" });
    await click(page, "#analyze-food-button");
    await waitForVisible(page, "#state-success");
    assert.equal(await page.evaluate("document.querySelector('#result-calories').value"), "204");
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [768, 1024],
      [1280, 800],
    ]) {
      await page.setViewport(width, height);
      assert.equal(
        await page.evaluate("document.documentElement.scrollWidth === document.documentElement.clientWidth"),
        true,
        `The nutrition result overflowed at ${width}x${height}`,
      );
      assert.equal(
        await page.evaluate("document.querySelector('#add-to-log').getBoundingClientRect().height >= 44"),
        true,
        `The food-log action was too small at ${width}x${height}`,
      );
    }
    await page.setViewport(390, 844);
    assert.equal(
      await page.evaluate("document.querySelector('#add-to-log').disabled"),
      false,
    );
    await page.evaluate(`(() => {
      const original = window.fetch;
      window.__failLogOnce = true;
      window.fetch = async (...args) => {
        const url = typeof args[0] === 'string' ? args[0] : args[0].url;
        if (url.includes('/rpc/create_food_log') && window.__failLogOnce) {
          window.__failLogOnce = false; throw new TypeError('Controlled local test failure');
        }
        return original(...args);
      };
      return true;
    })()`);
    await click(page, '#add-to-log');
    await page.waitFor('document.querySelector("#food-log-status").dataset.status === "error"', 'Log error did not preserve retry.');
    assert.equal(await page.evaluate('document.querySelector("#result-calories").value'), '204');
    assert.equal(await page.evaluate('document.querySelector("#view-today-log").hidden'), true);
    await page.capture('d4-log-error');
    await click(page, "#add-to-log");
    await page.waitFor(
      "document.querySelector('#food-log-status').textContent === \"Added to today's log.\"",
      "The explicit food-log action did not confirm its saved result.",
      15_000,
    );
    assert.equal(
      await page.evaluate("document.querySelector('#add-to-log').disabled"),
      true,
    );
    assert.equal(await page.evaluate('document.querySelector("#app").dataset.appState'), 'IDLE');
    assert.equal(await page.evaluate('document.querySelector("#food-query").value'), '');
    assert.equal(await page.evaluate('document.activeElement.id'), 'view-today-log');
    await page.waitFor(
      "!document.querySelector('#daily-log-list').hidden && document.querySelectorAll('#daily-log-list > li').length === 1",
      "The daily tracker did not refresh after the confirmed food log.",
      15_000,
    );
    await page.evaluate('document.querySelector("#food-log-feedback").scrollIntoView({block:"center"}); true');
    await page.capture('d4-log-success');
    await click(page, '#view-today-log');
    await waitForVisible(page, '#destination-today');
    await page.waitFor('document.activeElement.id === "daily-log-heading"', 'Saved-log action did not focus the refreshed log.');
    assert.equal(await page.evaluate('Boolean(document.querySelector("#daily-analyze-another").getClientRects().length)'), true);
    assert.deepEqual(await page.evaluate('[...document.querySelector("#daily-content").children].map(el=>el.className)'),
      ['daily-summary','daily-nutrients','daily-foods','goal-context']);
    await click(page, '#daily-analyze-another');
    await waitForVisible(page, '#state-idle');
    await setForm(page, { '#food-query': '100g regular banana' });
    await click(page, '#analyze-food-button');
    await waitForVisible(page, '#state-success');
    await click(page, '#primary-navigation [data-navigate="week"]');
    await click(page, '#primary-navigation [data-navigate="analyze"]');
    assert.equal(await page.evaluate('document.querySelector("#app").dataset.appState'), 'SUCCESS');
    assert.equal(await page.evaluate('document.querySelector("#food-query").value'), '100g regular banana');
    await click(page, '#primary-navigation [data-navigate="today"]');
    assert.equal(
      await page.evaluate("document.querySelector('#daily-calories').textContent"),
      "204 kcal",
    );
    assert.equal(
      await page.evaluate("document.querySelector('#daily-log-list h3').textContent"),
      "Cooked White Rice",
    );
    assert.equal(
      await page.evaluate(`(() => {
        const meter = document.querySelector('#daily-calorie-meter');
        return meter.value > 0 && meter.max > 0 && Boolean(meter.getAttribute('aria-valuetext'));
      })()`),
      true,
    );
    await page.waitFor(
      "document.querySelector('#week-chart .column[aria-pressed=true]').getAttribute('aria-label').includes('204 kcal')",
      "The weekly tracker did not refresh after the confirmed food log.",
      15_000,
    );
    assert.equal(
      await page.evaluate("document.querySelectorAll('#weekly-day-list > li').length"),
      7,
    );
    const todayDate = await page.evaluate("document.querySelector('#daily-date').value");
    const previousDateValue = new Date(`${todayDate}T12:00:00Z`);
    previousDateValue.setUTCDate(previousDateValue.getUTCDate() - 1);
    const previousDate = previousDateValue.toISOString().slice(0, 10);

    await click(page, '[data-navigate="today"]');
    await click(page, '#daily-log-list button[aria-label="Edit Cooked White Rice"]');
    await page.waitFor(
      "document.querySelector('#log-edit-dialog').open",
      "The edit-entry dialog did not open.",
    );

    await verifyPrimaryReflow('d5-log-edit');
    await page.capture('d5-log-edit');
    await setForm(page, { '#log-edit-quantity': '0' });
    await waitForVisible(page, '#log-quantity-error');
    assert.equal(await page.evaluate('document.querySelector("#log-edit-submit").disabled'), true);
    await page.evaluate(`(() => {
      const original = window.fetch;
      window.__d5FailEditOnce = true;
      window.__d5FailDeleteOnce = true;
      window.fetch = async (...args) => {
        const url = typeof args[0] === 'string' ? args[0] : args[0].url;
        if (url.includes('/rpc/update_food_log') && window.__d5FailEditOnce) {
          window.__d5FailEditOnce = false;
          await new Promise(resolve => setTimeout(resolve, 800));
          throw new TypeError('Controlled local edit failure');
        }
        if (url.includes('/food_logs?') && args[1]?.method === 'DELETE' && window.__d5FailDeleteOnce) {
          window.__d5FailDeleteOnce = false;
          await new Promise(resolve => setTimeout(resolve, 800));
          throw new TypeError('Controlled local delete failure');
        }
        return original(...args);
      };
      return true;
    })()`);
    await setForm(page, {
      "#log-edit-quantity": "2",
      "#log-edit-date": previousDate,
      "#log-edit-time": "12:00",
    });

    await click(page, '#log-edit-submit');
    await page.waitFor('document.querySelector("#log-edit-submit").disabled', 'Edit pending controls were not disabled.');
    if (DESIGN_AUDIT) { await page.pressKey("Escape"); await page.pressKey("Escape"); }
    else await page.evaluate('document.querySelector("#log-edit-dialog").dispatchEvent(new Event("cancel", {cancelable:true})); true');
    assert.equal(await page.evaluate('document.querySelector("#log-edit-dialog").open'), true);
    await waitForVisible(page, '#log-edit-error');
    assert.equal(await page.evaluate('document.querySelector("#log-edit-quantity").value'), '2');
    await page.capture('d5-log-edit-error');
    await click(page, "#log-edit-submit");
    await page.waitFor(
      "!document.querySelector('#log-edit-dialog').open && !document.querySelector('#daily-empty').hidden && document.querySelector('#daily-calories').textContent === '0 kcal'",
      "Editing an entry to another date did not refresh the original day.",
      15_000,
    );

    await click(page, "#daily-previous");
    await page.waitForFunction(
      function (expectedDate) {
        return document.querySelector('#daily-date').value === expectedDate
          && document.querySelectorAll('#daily-log-list > li').length === 1
          && document.querySelector('#daily-calories').textContent === '408 kcal';
      },
      [previousDate],
      "Edited cup serving did not move to the previous day with recalculated nutrition.",
      15_000,
    );
    await click(page, '#daily-log-list button[aria-label="Delete Cooked White Rice"]');
    await page.waitFor(
      "document.querySelector('#log-delete-dialog').open",
      "The delete-entry confirmation did not open.",
    );
    await verifyPrimaryReflow('d5-log-delete');
    await page.capture('d5-log-delete');
    assert.equal(await page.evaluate('document.activeElement.id'), 'log-delete-cancel');
    await click(page, "#log-delete-cancel");
    await page.waitFor('document.activeElement.getAttribute("aria-label") === "Delete Cooked White Rice"', 'Cancel did not return focus to its invoking action.');
    assert.equal(
      await page.evaluate("document.querySelectorAll('#daily-log-list > li').length"),
      1,
    );
    await click(page, '#daily-log-list button[aria-label="Delete Cooked White Rice"]');

    await click(page, '#log-delete-confirm');
    await page.waitFor('document.querySelector("#log-delete-confirm").disabled', 'Delete pending controls were not disabled.');
    if (DESIGN_AUDIT) { await page.pressKey("Escape"); await page.pressKey("Escape"); }
    else await page.evaluate('document.querySelector("#log-delete-dialog").dispatchEvent(new Event("cancel", {cancelable:true})); true');
    assert.equal(await page.evaluate('document.querySelector("#log-delete-dialog").open'), true);
    await waitForVisible(page, '#log-delete-error');
    await page.capture('d5-log-delete-error');
    await click(page, "#log-delete-confirm");
    await page.waitFor(
      "!document.querySelector('#log-delete-dialog').open && !document.querySelector('#daily-empty').hidden && document.querySelector('#daily-calories').textContent === '0 kcal'",
      "Confirmed food-log deletion did not refresh the selected day.",
      15_000,
    );
    await click(page, '#primary-navigation [data-navigate="today"]');
    await page.waitForFunction(
      function (expectedDate) {
        return document.querySelector('#daily-date').value === expectedDate
          && !document.querySelector('#daily-empty').hidden;
      },
      [todayDate],
      "Today navigation did not restore the current empty day.",
    );
    await click(page, '[data-navigate="week"]');
    const currentWeekLabel = await page.evaluate(
      "document.querySelector('#weekly-range-label').textContent",
    );
    await click(page, "#weekly-previous");
    await page.waitForFunction(
      function (expectedLabel) {
        return document.querySelector('#weekly-range-label').textContent !== expectedLabel
          && !document.querySelector('#weekly-content').hidden;
      },
      [currentWeekLabel],
      "Previous-week navigation did not load another Monday-through-Sunday range.",
    );
    await click(page, "#weekly-current");
    await page.waitForFunction(
      function (expectedLabel) {
        return document.querySelector('#weekly-range-label').textContent === expectedLabel
          && document.querySelectorAll('#weekly-day-list > li').length === 7;
      },
      [currentWeekLabel],
      "Current-week navigation did not restore the weekly history.",
    );


    await verifyPrimaryReflow('d5-week');
    await page.capture('d5-week');
    assert.equal(await page.evaluate(`[...document.querySelectorAll("#week-chart .column")].every((column, index) => {
      const row = document.querySelectorAll("#weekly-day-list > li")[index];
      return row && column.getAttribute("aria-label") === row.firstElementChild.getAttribute("aria-label")
        && column.disabled === !row.querySelector("button");
    }) && document.querySelectorAll("#week-chart .column").length === 7`), true);
    await page.evaluate(`(() => {
      const original = window.fetch;
      window.__d5WeekFailOnce = true;
      window.fetch = async (...args) => {
        const url = typeof args[0] === 'string' ? args[0] : args[0].url;
        if (url.includes('/food_logs?') && url.includes('local_date=gte') && window.__d5WeekFailOnce) {
          window.__d5WeekFailOnce = false;
          return new Response(JSON.stringify({code:'LOCAL_TEST_FAILURE'}), {status:400, headers:{'Content-Type':'application/json'}});
        }
        return original(...args);
      };
      return true;
    })()`);
    await click(page, '#weekly-previous');
    await waitForVisible(page, '#weekly-error');
    await page.capture('d5-week-error');
    await click(page, '#weekly-retry');
    await waitForVisible(page, '#weekly-content');
    await waitForVisible(page, '#weekly-empty');
    assert.equal(await page.evaluate('document.querySelectorAll("#weekly-day-list > li").length'), 7);
    await page.capture('d5-week-empty');

    if (process.env.AUTH_TEST_RENDER_FIXTURES === '1') {
      // Presentation-only synthetic fixtures. No record is sent to Supabase.
      await page.evaluate(`(async () => {
        const {createWeeklyView} = await import('/js/dashboard/weekly-view.js');
        const {buildWeeklySummary} = await import('/js/dashboard/weekly-summary.js');
        const logs = Array.from({length:100}, (_, i) => ({
          localDate: i < 50 ? '2026-12-02' : '2026-12-03', caloriesKcal: 70,
          proteinG:null, carbohydratesG:0, fatG:0, fiberG:null, sugarG:null, sodiumMg:null
        }));
        const summary = buildWeeklySummary({
          logs, targets:[{targetKcal:2000, effectiveFrom:'2026-12-02T00:00:00Z', effectiveTo:null}],
          selectedWeekStart:'2026-11-30', timezoneName:'Asia/Manila', now:new Date('2026-12-03T04:00:00Z')
        });
        const noop = () => {};
        createWeeklyView({onPrevious:noop,onNext:noop,onCurrent:noop,onRetry:noop}).showSummary(summary);
        return true;
      })()`);
      assert.equal(await page.evaluate('document.querySelector("#weekly-average-note").textContent.includes("2 of those days")'), true);
      assert.equal(await page.evaluate('document.querySelector("#weekly-day-list li:nth-child(3) button").getAttribute("aria-label").includes("above target")'), true);
      assert.equal(await page.evaluate('document.querySelectorAll("#week-chart .column .target-line").length'), 7);
      assert.equal(await page.evaluate('document.querySelectorAll("#week-chart .column:disabled").length'), 3);
      await verifyPrimaryReflow('d5-fixture-dense-partial-week');
      await page.capture('d5-fixture-dense-partial-week');
      await page.setViewport(1280,800);
      await page.capture('d5-fixture-dense-partial-week-desktop');
      await page.setViewport(390,844);
      await click(page, '#primary-navigation [data-navigate="settings"]');
      await page.evaluate(`(async () => {
        const {createTargetHistoryView} = await import('/js/settings/target-history-view.js');
        const noop = () => {};
        const view = createTargetHistoryView({onLoad:noop,onClose:noop});
        view.showHistory([], 'Asia/Manila');
        if (!document.querySelector('#target-history-status').textContent.includes('No saved')) throw new Error('Empty history message missing');
        view.showError(true);
        if (!document.querySelector('#target-history-retry').hidden) throw new Error('Session-required history must not offer retry');
        view.showHistory(Array.from({length:30}, (_, i) => ({
          goalType: i % 2 ? 'maintain' : 'lose', targetKcal: i===1 ? null : 2000,
          methodology:i===2 ? '<img src=x onerror=alert(1)>'.repeat(8) : 'nasem-dri-energy-2023-directional-sepv',
          methodologyVersion:'1.0.0', effectiveFrom:'2026-12-01T04:00:00Z', effectiveTo:i ? '2026-12-02T04:00:00Z' : null
        })), 'Asia/Manila');
        return true;
      })()`);
      assert.equal(await page.evaluate('document.querySelectorAll("#target-history-list img").length'), 0);
      assert.equal(await page.evaluate('document.querySelectorAll("#target-history-list > li").length'), 30);
      await verifyPrimaryReflow('d5-fixture-long-history');
      await page.evaluate('document.querySelector("#target-history").scrollIntoView({block:"start"}); true');
      await page.capture('d5-fixture-long-history');
      await page.setViewport(1280,800);
      await page.capture('d5-fixture-long-history-desktop');
      await page.setViewport(390,844);
    }
    await page.navigate(APP_URL);
    await waitForVisible(page, "#protected-app", 15_000);
    await waitForVisible(page, "#profile-home", 15_000);

    if (process.env.AUTH_TEST_CATALOG_AUDIT === "1") {
      await auditCatalogJourney(page, { click, setForm, waitForVisible });
    }
    await click(page, '#primary-navigation [data-navigate="settings"]');
    await waitForVisible(page, "#settings-panel");
    await click(page, "#logout-button");
    await click(page, 'dialog[open][aria-label="Log out?"] .button--primary');
    await waitForVisible(page, "#auth-signed-out");
    assert.equal(await page.evaluate("document.querySelector('#protected-app').hidden"), true);
    assert.deepEqual(await page.evaluate('["profile-home-greeting","log-edit-name","log-delete-name"].map(id=>document.getElementById(id).textContent)'), ['', '', '']);
    assert.equal(await page.evaluate('document.querySelector("#log-edit-quantity").value'), '');

    await click(page, '[data-auth-view="signup"]');
    await setForm(page, {
      "#signup-email": EMAIL,
      "#signup-password": PASSWORD,
      "#signup-password-confirmation": PASSWORD,
    });
    await click(page, "#signup-submit");
    await waitForVisible(page, "#auth-verification-pending");
    await click(page, '[data-auth-view="login"]');
    await setForm(page, {
      "#login-email": EMAIL,
      "#login-password": "incorrect-password",
    });
    await click(page, "#login-submit");
    await page.waitFor(
      "document.querySelector('#login-error').textContent === 'The email or password is incorrect.'",
      "Invalid login did not return the sanitized message.",
    );

    await setForm(page, {
      "#login-email": EMAIL,
      "#login-password": PASSWORD,
    });
    await click(page, "#login-submit");
    await waitForVisible(page, "#protected-app");
    await waitForVisible(page, "#profile-home");

    await page.evaluate(`(() => {
      for (const key of Object.keys(localStorage)) {
        if (!key.startsWith('sb-')) continue;
        const stored = JSON.parse(localStorage.getItem(key));
        stored.access_token = 'expired';
        stored.refresh_token = 'revoked';
        stored.expires_at = 1;
        localStorage.setItem(key, JSON.stringify(stored));
      }
      return true;
    })()`);
    await page.navigate(APP_URL);
    await page.waitFor(
      "!document.querySelector('#auth-login').hidden || !document.querySelector('#auth-signed-out').hidden",
      "Expired session did not return to account access.",
      15_000,
    );
    assert.equal(await page.evaluate("document.querySelector('#protected-app').hidden"), true);

    if (await page.evaluate("!document.querySelector('#auth-signed-out').hidden")) {
      await click(page, '[data-auth-view="login"]');
    }
    await setForm(page, {
      "#login-email": EMAIL,
      "#login-password": PASSWORD,
    });
    await click(page, "#login-submit");
    await waitForVisible(page, "#protected-app");
    await waitForVisible(page, "#profile-home");
    await click(page, '#primary-navigation [data-navigate="settings"]');
    await waitForVisible(page, "#settings-panel");
    await click(page, "#logout-button");
    await click(page, 'dialog[open][aria-label="Log out?"] .button--primary');
    await waitForVisible(page, "#auth-signed-out");

    await click(page, '[data-auth-view="login"]');
    await click(page, '[data-auth-view="forgot"]');
    if (DESIGN_AUDIT) await page.capture('d6-auth-forgot-password');
    await setForm(page, { "#forgot-email": EMAIL });
    await click(page, "#forgot-submit");
    await waitForVisible(page, "#auth-reset-requested");

    const resetMail = await waitForMail(EMAIL, /reset/i, confirmationMail.id);
    await page.navigate(getFirstHttpLink(resetMail.detail));
    await waitForVisible(page, "#auth-update-password", 15_000);
    await setForm(page, {
      "#update-password": UPDATED_PASSWORD,
      "#update-password-confirmation": UPDATED_PASSWORD,
    });
    await click(page, "#update-password-submit");
    await waitForVisible(page, "#protected-app");
    await waitForVisible(page, "#profile-home");

    await click(page, '#primary-navigation [data-navigate="settings"]');
    await waitForVisible(page, "#settings-panel");
    await click(page, "#logout-button");
    await click(page, 'dialog[open][aria-label="Log out?"] .button--primary');
    await waitForVisible(page, "#auth-signed-out");
    await click(page, '[data-auth-view="login"]');
    await setForm(page, {
      "#login-email": EMAIL,
      "#login-password": UPDATED_PASSWORD,
    });
    await click(page, "#login-submit");
    await waitForVisible(page, "#protected-app");
    await waitForVisible(page, "#profile-home");

    await click(page, '#primary-navigation [data-navigate="settings"]');

    await click(page, '.delete-account');
    await click(page, 'dialog[open][aria-label="Delete account?"] button:last-child');
    await page.waitFor('document.querySelector("#settings-delete-dialog").open', 'Account confirmation did not open.');
    assert.equal(await page.evaluate('document.activeElement.id'), 'settings-delete-cancel');
    assert.equal(await page.evaluate('document.querySelector("#settings-delete-submit").disabled'), true);
    await verifyPrimaryReflow('d5-account-delete');
    await page.capture('d5-account-delete');
    if (DESIGN_AUDIT) await page.pressKey("Escape");
    else await click(page, '#settings-delete-cancel');
    await page.waitFor('document.activeElement.matches(".delete-account")', 'Account cancel did not restore focus.');

    // A trusted activation is required for native CloseWatcher cancellation.
    if (DESIGN_AUDIT) await page.pressEnter();
    else await click(page, '.delete-account');
    await click(page, 'dialog[open][aria-label="Delete account?"] button:last-child');
    await page.evaluate(`(() => {
      const original = window.fetch;
      window.__d5ThrottleOnce = true;
      window.fetch = async (...args) => {
        const url = typeof args[0] === 'string' ? args[0] : args[0].url;
        if (url.includes('/functions/v1/delete-account') && window.__d5ThrottleOnce) {
          window.__d5ThrottleOnce = false;
          await new Promise(resolve => { window.__d5ReleaseThrottle = resolve; });
          return new Response(JSON.stringify({error:'rate_limited'}), {status:429, headers:{'Content-Type':'application/json'}});
        }
        return original(...args);
      };
      return true;
    })()`);
    await setForm(page, {
      "#settings-current-password": "incorrect-password",
      "#settings-delete-confirmation": "DELETE",
    });

    await click(page, '#settings-delete-submit');
    await page.waitFor('document.querySelector("#settings-delete-cancel").disabled', 'Account deletion did not lock pending controls.');
    await page.waitFor('typeof window.__d5ReleaseThrottle === "function"', 'Controlled throttle request did not start.');
    assert.equal(await page.evaluate('document.querySelector("#settings-delete-dialog").open'), true, 'Account dialog closed before pending cancellation');
    if (DESIGN_AUDIT) { await page.pressKey("Escape"); await page.pressKey("Escape"); }
    else await page.evaluate('document.querySelector("#settings-delete-dialog").dispatchEvent(new Event("cancel", {cancelable:true})); true');
    assert.equal(await page.evaluate('document.querySelector("#settings-delete-dialog").open'), true);
    await page.evaluate('window.__d5ReleaseThrottle(); true');
    await waitForVisible(page, '#settings-delete-error', 15000);
    assert.equal(await page.evaluate('document.querySelector("#settings-delete-error").textContent.includes("15 minutes")'), true);
    await page.capture('d5-account-throttled');
    await click(page, "#settings-delete-submit");
    await waitForVisible(page, "#settings-delete-error", 15_000);
    assert.equal(
      await page.evaluate("document.querySelector('#protected-app').hidden"),
      false,
    );
    await setForm(page, {
      "#settings-current-password": UPDATED_PASSWORD,
      "#settings-delete-confirmation": "DELETE",
    });
    await click(page, "#settings-delete-submit");
    await waitForVisible(page, "#auth-signed-out", 20_000);
    assert.equal(
      await page.evaluate("document.querySelector('#protected-app').hidden"),
      true,
    );
    await click(page, '[data-auth-view="login"]');
    await setForm(page, {
      "#login-email": EMAIL,
      "#login-password": UPDATED_PASSWORD,
    });
    await click(page, "#login-submit");
    await page.waitFor(
      "document.querySelector('#login-error').textContent === 'The email or password is incorrect.'",
      "A hard-deleted account could still log in.",
      15_000,
    );

    await page.navigate(`${APP_URL}?auth=recovery&error_code=otp_expired`);
    await waitForVisible(page, "#auth-error");
    assert.equal(await page.evaluate("document.querySelector('#protected-app').hidden"), true);

    if (DESIGN_AUDIT && process.env.AUTH_TEST_RENDER_FIXTURES === '1') {
      await auditConditionalDesignStates(page);
      await page.navigate(APP_URL);
      await waitForVisible(page, '#auth-signed-out');
    }

    if (DESIGN_AUDIT) await finalizeDesignAudit({fixtures:process.env.AUTH_TEST_RENDER_FIXTURES === '1'});

    console.log("Local integration passed: D5 owner target-history/retry/name-only preservation, settings validation/save retry, account-dialog cancel/focus; five-stage onboarding/review with no intermediate writes and safe retry, seven calculator states/serving/Advanced Input, explicit log retry and View today navigation, guarded four-destination navigation, Back/Forward, refresh, keyboard/phone/desktop shell, signup, confirmation, onboarding, Maintain/Lose/Gain target settings, captured-snapshot log edit/delete, daily and weekly refresh, protected account deletion, session restoration, password recovery, and bad-link handling.");
  } catch (error) {
    await page.capture('d5-failure');
    const messages = await page.evaluate('[...document.querySelectorAll("[role=alert]")].filter(el => !el.closest("[hidden]")).map(el => el.textContent).join(" | ")');
    throw new Error(`${error.message} Visible feedback: ${messages}`, { cause: error });
  } finally {
    await page.close();
  }
}

const closeTestBrowser = P11_BROWSER ? async () => {} : await ensureTestBrowser();
try {
  await run();
} finally {
  await closeTestBrowser();
}

