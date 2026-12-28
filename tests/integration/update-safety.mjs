// Run against the loopback publisher, separately from update-review.mjs.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch({channel:"chrome"});
try {
  const context = await browser.newContext({viewport:{width:390,height:844},colorScheme:"dark",isMobile:true,hasTouch:true});
  context.setDefaultTimeout(6000);
  const origin = "http://127.0.0.1:5197/";
  const lab = await context.newPage();
  await lab.goto(origin+"publisher");
  await lab.click("#reset");
  const page = await context.newPage();
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.goto(origin);
  await page.waitForSelector("#daily-content");
  await page.tap("#appearance");
  await page.locator("dialog[open] button").filter({hasText:"System"}).tap();
  await page.tap("nav [data-navigate=analyze]");
  await page.fill("#food-query","rice");
  await page.evaluate(()=>document.querySelector("#food-query").setSelectionRange(2,2));
  await lab.click("[data-build=B]");
  await lab.getByText("Live build B").waitFor();
  await lab.click("#announce");
  await page.waitForSelector("#update-notice");
  assert.deepEqual(await page.evaluate(()=>[document.activeElement.id,document.activeElement.selectionStart]),["food-query",2]);
  await page.tap("#update-reload");
  await page.waitForSelector("#update-dialog");
  await page.screenshot({path:".vercel/update-dark-dialog.png"});
  await page.touchscreen.tap(5,5);
  assert.ok(await page.isVisible("#update-dialog"));
  const held=Promise.withResolvers();
  await page.route("**/version.json", route=>held.resolve(route),{times:1});
  await page.tap("#update-discard");
  const route=await held.promise;
  await page.tap("#update-keep");
  await route.continue();
  await page.waitForFunction(()=>!document.getElementById("update-reload").disabled);
  assert.equal(await page.inputValue("#food-query"),"rice");
  await page.fill("#food-query","fried pork belly");
  await page.tap("#analyze-food-button");
  await page.waitForSelector("#needs-amount-value");
  await page.fill("#needs-amount-value","100");
  await page.tap("#needs-amount-form [type=submit]");
  await page.waitForSelector("#state-success");
  await page.tap("#update-reload");
  await page.tap("#update-keep");
  assert.ok(await page.isVisible("#state-success"));
  await page.tap("nav [data-navigate=settings]");
  await page.tap(".delete-account");
  assert.equal(await page.isVisible("#update-notice"),false);
  await page.keyboard.press("Escape");
  await page.waitForSelector("#update-notice");
  // Reproduce the shell visibility contract used during a password recovery.
  await page.evaluate(()=>{
    document.getElementById("protected-app").hidden=true;
    document.getElementById("auth-main").hidden=false;
    document.getElementById("auth-update-password").hidden=false;
  });
  await page.waitForSelector("#update-notice",{state:"hidden"});
  await lab.click("#duplicate");
  await page.waitForSelector("#auth-update-password");
  assert.equal(await page.isVisible("#update-notice"),false);
  assert.deepEqual(errors,[]);
  console.log("Touch, caret, backdrop, cancelled discard race, result, critical sheet and recovery visibility passed.");
} finally { await browser.close(); }
