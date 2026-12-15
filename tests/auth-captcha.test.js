import assert from "node:assert/strict";
import test from "node:test";

import { createAuthCaptcha } from "../js/auth/auth-captcha.js";

test("uses a local-only CAPTCHA adapter when no site key is configured", () => {
  const captcha = createAuthCaptcha({ appEnvironment: "local", siteKey: null });
  assert.deepEqual(captcha.getToken("login"), {
    ok: true,
    token: "local-development",
  });
});

test("fails closed outside local development when no site key is configured", () => {
  const captcha = createAuthCaptcha({ appEnvironment: "staging", siteKey: null });
  assert.deepEqual(captcha.getToken("signup"), {
    ok: false,
    code: "CAPTCHA_UNAVAILABLE",
  });
});

test("requires a completed widget and resets single-use tokens", async () => {
  const container = { textContent: "", dataset: {}, clientWidth: 390 };
  let options;
  let resetWidget;
  const windowObject = {
    turnstile: {
      render(element, nextOptions) {
        assert.equal(element, container);
        options = nextOptions;
        return "widget-1";
      },
      reset(widgetId) {
        resetWidget = widgetId;
      },
    },
  };
  const documentObject = {
    getElementById: () => container,
  };
  const captcha = createAuthCaptcha({
    appEnvironment: "staging",
    siteKey: "0x4AAAAAAAA_test_public_site_key",
    documentObject,
    windowObject,
  });

  await captcha.prepare("login");
  assert.deepEqual(captcha.getToken("login"), {
    ok: false,
    code: "CAPTCHA_REQUIRED",
  });
  assert.equal(options.size, "flexible");
  options.callback("single-use-token");
  assert.deepEqual(captcha.getToken("login"), {
    ok: true,
    token: "single-use-token",
  });
  captcha.reset("login");
  assert.equal(resetWidget, "widget-1");
  assert.equal(captcha.getToken("login").ok, false);
});


test("CAPTCHA adapts to available width without clipping or retaining a replaced token", async () => {
  const container = { textContent: "", dataset: {}, clientWidth: 260 };
  const renders = [];
  const removed = [];
  let resize;
  const captcha = createAuthCaptcha({
    appEnvironment: "staging", siteKey: "public-test-key",
    documentObject: { getElementById: () => container },
    windowObject: {
      ResizeObserver: class { constructor(callback) { resize = callback; } observe() {} },
      turnstile: {
        render: (_container, options) => { renders.push(options); return renders.length; },
        remove: (id) => removed.push(id),
      },
    },
  });
  await captcha.prepare("login");
  assert.equal(renders[0].size, "compact");
  renders[0].callback("old-token");
  container.clientWidth = 0;
  resize();
  assert.equal(captcha.getToken("login").token, "old-token");
  container.clientWidth = 390;
  resize();
  assert.equal(renders[1].size, "flexible");
  assert.deepEqual(removed, [1]);
  assert.equal(captcha.getToken("login").code, "CAPTCHA_REQUIRED");
  renders[0].callback("stale-token");
  assert.equal(captcha.getToken("login").code, "CAPTCHA_REQUIRED");
  renders[1].callback("new-token");
  renders[0]["expired-callback"]();
  renders[0]["error-callback"]();
  container.clientWidth = 420;
  resize();
  await captcha.prepare("login");
  assert.equal(renders.length, 2);
  assert.equal(captcha.getToken("login").token, "new-token");
});
