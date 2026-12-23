// DOM-only. No auth requests, live writes, screenshots, traces or video.
import assert from "node:assert/strict";
import { createServer } from "vite";
import { chromium, firefox, webkit } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const server = await createServer({ envDir:false, server:{host:"127.0.0.1",port:5196,strictPort:true},logLevel:"error" });
const origin = "http://127.0.0.1:5196";
// Check the controls themselves while the live error occupies its own grid row.
async function checkAmountLayout(page, advanced) {
  const ids = advanced
    ? ["advanced-amount", "advanced-unit", "advanced-amount-error"]
    : ["needs-amount-value", "needs-amount-unit", "needs-amount-error"];
  for (const width of [320, 360, 385, 390, 430, 568, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 690 });
    for (const fontSize of ["", "150%"]) {
      const [amount, unit, error, overflow] = await page.evaluate(({ids, fontSize}) => {
        document.documentElement.style.fontSize = fontSize;
        const rects = ids.map(id => document.getElementById(id).getBoundingClientRect().toJSON());
        return [...rects, document.documentElement.scrollWidth > innerWidth];
      }, {ids, fontSize});
      const context = JSON.stringify({width, advanced, fontSize, amount, unit, error});
      assert.ok(!overflow && error.height > 0 && error.top >= unit.bottom, context);
      assert.ok(Math.abs(error.left - amount.left) < 1 && Math.abs(error.right - unit.right) < 1, context);
      if (advanced && width <= 384) {
        assert.ok(unit.top >= amount.bottom, context);
      } else {
        assert.ok(Math.abs(amount.top - unit.top) < 1 && Math.abs(amount.height - unit.height) < 1, context);
      }
    }
  }
  await page.evaluate(() => document.documentElement.style.fontSize = "");
  await page.setViewportSize({width:390, height:690});
}

async function mount() {
  const {createPrivateApplication} = await import("/js/private-app.js");
  const {createAuthUI} = await import("/js/auth/auth-ui.js");
  const user = {id:"fixture", email:"local@example.test"};
  const captcha = { reset(){},prepare(){} };
  const auth = createAuthUI({onLogout(){throw Error("Unexpected logout")}}, captcha);
  const profile = { user_id:user.id, display_name:"Local Reviewer", date_of_birth:"1990-03-10",
    height_cm:171, weight_kg:70, sex_for_energy_equation:"female", activity_category:"inactive", goal_type:"maintain", timezone_name:"UTC" };
  const target = { id:"fixture-target", target_kcal:1800, maintenance_kcal:1800, goal_type:"maintain", activity_category:"inactive",
    methodology:"nasem-dri-energy-2023-eer", methodology_version:"test", effective_from:"2020-01-01T00:00:00Z",effective_to:null };
  const now = new Date().toISOString();
  const logs = [{id:"fixture-log",food_id:"cooked-white-rice",food_name_snapshot:"Cooked white rice",
    entered_unit:"grams", entered_quantity:100,normalized_amount:100,normalized_unit:"g",
    local_date:now.slice(0,10),consumed_at:now,timezone_at_entry:"UTC", calories_kcal:129,
    protein_g:null,fat_g:0,carbohydrates_g:null,sodium_mg:null,sugar_g:null,fiber_g:null}];
  window.writes = [];
  window.runtime = createPrivateApplication({
    from(table) {
      let data = table==="profiles"?[profile]:table==="food_logs"?logs:[target];
      return {
        select(){return this},order(){return this},is(){return this},
        eq(key,value){if(key==="local_date") data=data.filter(row=>row[key]===value);return this},
        gte(key,value){data=data.filter(row=>row[key]>=value);return this},
        lte(key,value){data=data.filter(row=>row[key]<=value);return this},
        limit(){return {data}},range(){return {data}},maybeSingle(){return {data:data[0]}},
      };
    },
    async rpc(name,args) {
      window.writes.push([name,args]);
      if (window.failOnce) { window.failOnce=false;return {error:{code:"TEST"}}; }
      if (name==="create_food_log") return {data:{log:logs[0]}};
      if (name!=="update_profile_settings") throw Error("Unexpected request");
      profile.display_name=args.p_display_name;
      profile.weight_kg=args.p_weight_kg;
      return {data:{profile,target,targetChanged:args.p_target_kcal!=null}};
    },
  },{captcha});
  window.runtime.initialize();
  auth.showAuthenticated(user);
  await window.runtime.activate(user);
}
async function run(name) {
  const browser = await ({firefox,webkit}[name] ?? chromium).launch(name==="chrome"||name==="msedge"?{channel:name}:{});
  try {
    const context = await browser.newContext({colorScheme:"light",reducedMotion:"reduce"});
    const page = await context.newPage();
    page.setDefaultTimeout(4500);
    const errors=[];
    page.on("pageerror", e=>{errors.push(e.message); console.error(e.message)});
    await page.route("**/*", route=>{
      const url = new URL(route.request().url());
      if(url.origin!==origin) return route.abort();
      if(url.pathname==="/js/main.js") return route.fulfill({contentType:"text/javascript",body:"("+mount.toString()+")()"});
      return route.continue();
    });
    page.setDefaultNavigationTimeout(30000);
    await page.goto(origin,{waitUntil:"domcontentloaded"});
    const click = async selector => {
      const control = page.locator(selector).first();
      await control.scrollIntoViewIfNeeded();
      await control.click();
      // Allow the focus clearance handler and sticky navigation to settle.
      await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => done()))));
    };
    const visible = selector => page.locator(selector).first().waitFor({state:"visible"});
    const tab = which => click("nav [data-navigate="+which+"]");
    await visible("#daily-content");
    const checkLogo = async dark => {
      const file = await page.locator(".brand__mark").evaluate(async mark => {
        const image = new Image();
        image.src = getComputedStyle(mark).backgroundImage.slice(5,-2);
        await image.decode();
        return decodeURIComponent(new URL(image.src).pathname.split("/").pop());
      });
      assert.equal(file, dark ? "caloriecheck-logo-dark.png" : "caloriecheck-logo-light.png");
      const favicon = await page.locator('link[rel="icon"]').evaluate(async link => {
        const image = new Image();
        image.src = link.href;
        await image.decode();
        return new URL(link.href).pathname;
      });
      assert.equal(favicon, "/assets/brand/caloriecheck-logo-light.png");
    };
    await checkLogo(false);
    await page.emulateMedia({colorScheme:"dark"});
    await click("#appearance");
    await page.getByRole("button",{name:/^Light/, pressed:true}).click();
    assert.equal(await page.locator("html").getAttribute("data-appearance"), "Light");
    await checkLogo(false);
    await page.emulateMedia({colorScheme:"light"});
    assert.equal(await page.textContent("#daily-percent"), "7%");
    assert.equal(await page.textContent("#daily-proteinG"), "Not available");
    assert.equal(await page.textContent("#daily-fatG"), "0 g");
    assert.equal(await page.textContent("#week-total"), "129 kcal");
    assert.equal(await page.locator(".column").count(),7);
    const axe = async label => {
      if(name!=="chrome") return;
      const {violations} = await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();
      for(const v of violations) errors.push([label,v.id,v.nodes.slice(0,3).map(n=>n.target)]);
    };
    for(const width of [320,360,390,430,768,1024,1440]) {
      await page.setViewportSize({width,height:width===320?495:850});
      for(const view of ["today","analyze","week","settings"]) {
        await tab(view);
        const sizes=await page.evaluate(()=>{
          const rect = sel => document.querySelector(sel).getBoundingClientRect();
          const small = [...document.querySelectorAll("button,summary,nav a")].filter(b=>{
            const {width,height}=b.getBoundingClientRect();
            return width && height && (width<43.9||height<43.9) && !b.disabled && (!b.matches(".column") || width>=390 || width<32 || height<100);
          }).map(b=>b.id||b.className);
          return {overflow:document.documentElement.scrollWidth-innerWidth,small,header:rect(".site-header").height};
        });
        if(sizes.overflow>0||sizes.small.length||Math.abs(sizes.header-64)>1) errors.push([view,width,sizes]);
        if(width===390) {
          await axe(view);
          if(name==="chrome") console.log(view, await page.evaluate(() => {
            const selectors=["#profile-home-greeting","#daily-date-label","#choose-day",".daily-summary",".daily-nutrients","#daily-log-list","#idle-heading","#food-query","#analyze-food-button","#recents",".weekly-summary",".week-stats","#weekly-day-list","#settings-heading",".identity",".settings-summary",".settings-group"];
            return selectors.map(s=>[s,document.querySelector(s).getBoundingClientRect()]).filter(([,r])=>r.width).map(([s,r])=>[s,Math.round(r.y+scrollY),Math.round(r.height)]);
          }));
        }
      }
    }
    await page.setViewportSize({width:390,height:690});
    await tab("analyze");
    await page.fill("#food-query","203143314g fried rice");
    assert.ok(await page.isDisabled("#analyze-food-button"));
    assert.match(await page.textContent("#food-query-error"), /10,000 g/);
    await page.press("#food-query","Enter");
    await visible("#state-idle");
    await page.fill("#food-query","fried pork belly");
    await page.press("#food-query","Enter");
    await visible("#edit-amount-food");
    const calculate = "#needs-amount-form button[type=submit]";
    assert.ok(await page.isDisabled(calculate));
    await page.fill("#needs-amount-value","203143314");
    assert.ok(await page.isDisabled(calculate));
    assert.match(await page.textContent("#needs-amount-error"), /10,000 g/);
    await checkAmountLayout(page, false);
    await page.fill("#needs-amount-value","20");
    assert.ok(await page.isHidden("#needs-amount-error"));
    assert.ok(await page.isEnabled(calculate));
    for (const width of [320,360,390,430,768,1024,1440]) {
      await page.setViewportSize({width,height:690});
      const [edit, calculate] = await page.locator(".amount-actions button").evaluateAll(buttons =>
        buttons.map(button => button.getBoundingClientRect().toJSON()));
      assert.ok(edit.height >= 44 && calculate.height >= 44 && calculate.right <= width);
      if (width === 320) assert.ok(edit.bottom < calculate.top);
      else {
        assert.equal(edit.top, calculate.top);
        assert.equal(edit.height, calculate.height);
        assert.ok(edit.right < calculate.left);
      }
    }
    await page.setViewportSize({width:390,height:690});
    await axe("amount-light");
    await click("#edit-amount-food");
    assert.equal(await page.inputValue("#food-query"),"fried pork belly");
    assert.equal(await page.evaluate(()=>document.activeElement.id),"food-query");
    await click(".advanced-input summary");
    await page.fill("#advanced-food","chicken breast");
    await page.fill("#advanced-amount","51");
    await page.selectOption("#advanced-unit","cups");
    assert.ok(await page.isDisabled("#advanced-analyze-button"));
    assert.match(await page.textContent("#advanced-amount-error"), /50 cups/);
    await checkAmountLayout(page, true);
    await page.selectOption("#advanced-unit","grams");
    assert.ok(await page.isHidden("#advanced-amount-error"));
    assert.ok(await page.isEnabled("#advanced-analyze-button"));
    await page.fill("#advanced-amount","");
    await page.selectOption("#advanced-preparation","grilled");
    await click("#advanced-analyze-button");
    await visible("#edit-amount-food");
    assert.equal(await page.inputValue("#needs-amount-value"),"");
    await page.press("#edit-amount-food","Enter");
    assert.equal(await page.evaluate(()=>document.activeElement.id),"advanced-food");
    assert.equal(await page.inputValue("#advanced-food"),"chicken breast");
    assert.equal(await page.inputValue("#advanced-preparation"),"grilled");
    // Hold the pointer across the focus handler's animation frame.
    const analyze = page.locator("#advanced-analyze-button");
    await analyze.hover();
    await page.mouse.down();
    try {
      await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
      assert.ok(await analyze.evaluate(button => button.matches(":hover")), "Analyze moved during press");
    } finally {
      await page.mouse.up();
    }
    await page.fill("#needs-amount-value","100");
    await page.press("#needs-amount-value","Enter");
    await visible("#state-success");
    assert.match(await page.textContent("#result-food-name"),/chicken breast/i);
    assert.equal(await page.evaluate(()=>writes.length),0);
    await page.fill("#serving-adjustment","203143314");
    await page.press("#serving-adjustment","Enter");
    assert.ok(await page.isDisabled("#add-to-log"));
    assert.equal(await page.inputValue("#serving-adjustment"), "203143314");
    assert.match(await page.textContent("#serving-adjustment-error"), /10,000 g/);
    await page.fill("#serving-adjustment","10000");
    await page.press("#serving-adjustment","Enter");
    assert.ok(await page.isDisabled("#increase-serving"));
    assert.ok(await page.isEnabled("#add-to-log"));
    await page.fill("#serving-adjustment","100");
    await page.press("#serving-adjustment","Enter");
    assert.ok(await page.isEnabled("#increase-serving"));
    assert.equal(await page.evaluate(()=>writes.length),0);
    await click("#change-amount");
    await visible("#edit-amount-food");
    await click("#appearance");
    await page.getByRole("button",{name:"Dark",exact:true}).click();
    await checkLogo(true);
    await axe("amount-dark");
    await click("#edit-amount-food");
    await visible("#advanced-food");
    await page.reload();
    await visible("#daily-content");
    assert.equal(await page.locator("html").getAttribute("data-appearance"),"Dark");
    await checkLogo(true);
    for(const view of ["today","week","analyze","settings"]) {
      await tab(view); await axe("dark-"+view);
    }
    await click('[data-setting="Appearance"]');
    await page.getByRole("button",{name:"System",exact:true}).click();
    for(const colorScheme of ["dark","light"]) {
      await page.emulateMedia({colorScheme});
      await page.waitForFunction(c=>getComputedStyle(document.body).backgroundColor===c,
        colorScheme==="dark"?"rgb(11, 17, 32)":"rgb(248, 250, 252)");
      await checkLogo(colorScheme==="dark");
    }

    await page.setViewportSize({width:320,height:480});
    await page.evaluate(()=>{
      document.documentElement.style.fontSize="150%";
      document.getElementById("profile-home-greeting").textContent="W".repeat(80);
      document.getElementById("daily-calories").textContent="123,456 kcal";
    });
    for (const view of ["today","week","analyze","settings"]) {
      await tab(view);
      if (await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)) errors.push(["large",view]);
    }
    // Reproduce the focus transition WebKit can issue between pointer-down
    // and pointer-up. The whole shell is taller than this viewport.
    const shellScroll = await page.evaluate(async () => {
      const shell = document.getElementById("private-shell");
      window.scrollTo({ top: 0, behavior: "instant" });
      const before = window.scrollY;
      shell.focus({ preventScroll: true });
      await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
      return { focused: document.activeElement === shell, before, after: window.scrollY };
    });
    assert.ok(shellScroll.focused);
    assert.equal(shellScroll.after, shellScroll.before, "Shell focus moved Settings during a press");
    // A real control below the fixed navigation still needs focus clearance.
    const goal = page.locator('[data-setting="goalType"]');
    await goal.evaluate(button => button.focus({ preventScroll: true }));
    await page.waitForFunction(() => {
      const button = document.querySelector('[data-setting="goalType"]');
      const rect = button.getBoundingClientRect();
      return document.activeElement === button &&
        rect.top >= document.querySelector(".site-header").getBoundingClientRect().bottom &&
        rect.bottom <= document.getElementById("primary-navigation").getBoundingClientRect().top;
    });
    await click('[data-setting="goalType"]');
    await visible("#edit-sheet[open]");
    await page.locator("#cancel-field").scrollIntoViewIfNeeded();
    await page.keyboard.press("Escape");
    await page.locator("#edit-sheet").waitFor({ state: "hidden" });
    await page.evaluate(()=>{document.documentElement.style.fontSize="";document.body.style.zoom="2"});
    await page.setViewportSize({width:780,height:850});
    for (const view of ["today","week","analyze","settings"]) {
      await tab(view);
      if (await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)) errors.push(["zoom",view]);
    }
    await page.evaluate(()=>document.body.style.zoom="");
    await page.setViewportSize({width:390,height:690});
    await tab("analyze");
    await tab("today");
    await click('#daily-log-list button[aria-label^="Edit "]');
    await page.fill("#log-edit-quantity","10001");
    assert.ok(await page.isDisabled("#log-edit-submit"));
    assert.match(await page.textContent("#log-quantity-error"), /10,000 g/);
    await page.fill("#log-edit-quantity","200");
    assert.ok(await page.isEnabled("#log-edit-submit"));
    await click("#log-edit-cancel");
    await tab("analyze");
    await click(".recent");
    await visible("#state-success");
    assert.match(await page.textContent("#result-calories"),/129/);
    assert.equal(await page.evaluate(()=>writes.length),0);
    await axe("result");
    await page.fill("#serving-adjustment", "100.0");
    await click("#add-to-log");
    await visible("#view-today-log");
    assert.equal(await page.evaluate(()=>document.activeElement.id==="food-query"),false);
    await page.fill("#food-query","shanghai");
    await click(".advanced-input summary");
    await page.fill("#advanced-food","rice");
    await click(".advanced-input summary");
    assert.equal(await page.inputValue("#food-query"),"shanghai");
    await page.press("#food-query","Enter");
    await visible("#state-ambiguous");
    await tab("week");
    await click(".column");
    await visible(".day-detail");
    await click("#weekly-previous");
    await visible("#weekly-empty");
    await click(".open-day");
    await visible("#daily-empty");
    await page.goBack();
    await visible("#weekly-empty");
    await tab("settings");
    await click('[data-setting="weightKg"]');
    await visible("#settings-weight-kg");
    await axe("weight");
    await page.fill("#settings-weight-kg","75");
    await click("#settings-profile-submit");
    await visible("#pending-edits");
    await tab("today");
    await tab("settings");
    await visible("#pending-edits");
    await click('[data-setting="heightCm"]');
    await visible("#settings-height-cm");
    await page.fill("#settings-height-cm","180");
    await page.goBack();
    await page.waitForFunction(()=>!document.querySelector("dialog[open]"));
    await visible("#pending-edits");
    assert.match(await page.textContent('[data-setting="heightCm"]'),/171/);
    await click("#edit-profile");
    await page.fill("#settings-display-name","New local reviewer");
    await click("#settings-profile-submit");
    await visible("#pending-edits");
    assert.equal(await page.evaluate(()=>writes.at(-1)[1].p_target_kcal),null);
    assert.equal(await page.evaluate(()=>writes.at(-1)[1].p_weight_kg),70);
    await click("#pending-edits .button--primary");
    assert.equal(await page.isDisabled("#settings-profile-submit"),true);
    await axe("review");
    await click("#settings-life-stage-confirmation");
    await page.evaluate(()=>window.failOnce=true);
    await click("#settings-profile-submit");
    await visible("#settings-profile-error");
    await click("#settings-profile-submit");
    await page.waitForFunction(()=>document.getElementById("pending-edits").hidden);
    assert.deepEqual(await page.evaluate(()=>writes.map(([name])=>name)),["create_food_log",...Array(3).fill("update_profile_settings")]);
    await click('[data-setting="goalType"]');
    await page.keyboard.press("Escape");
    await click('[data-setting="goalType"]');
    await click("#settings-goal-lose");
    await click("#settings-profile-submit");
    await click("#pending-edits .button--primary");
    await click("#settings-life-stage-confirmation");
    assert.equal(await page.isDisabled("#settings-profile-submit"),true);
    await click("#settings-directional-safety-confirmation");
    assert.equal(await page.isDisabled("#settings-profile-submit"),false);
    await click("#cancel-field");
    await click("#pending-edits .button--primary");
    assert.equal(await page.isChecked("#settings-life-stage-confirmation"),false);
    await click("#cancel-field");
    await click("#pending-edits .button--text");
    await click('[data-setting="report"]');
    await visible("dialog[open] [data-bug-report-link]");
    await page.keyboard.press("Escape");
    await click("#target-history-toggle");
    await visible("#target-history");
    await click("#target-history-toggle");
    await click("#logout-button");
    await page.keyboard.press("Escape");
    await click(".delete-account");
    await page.getByText("Review account deletion",{exact:true}).filter({visible:true}).click();
    await visible("#settings-delete-dialog");
    await click("#settings-delete-cancel");
    await page.evaluate(()=>runtime.initialize());
    assert.equal(await page.locator(".recent").count(),0);
    assert.deepEqual(errors,[]);
    console.log(name,"passed");
  } finally {await browser.close()}
}
try {
  await server.listen();
  for(const name of process.argv.length>2 ? process.argv.slice(2) : ["chrome"]) await run(name);
} finally {await server.close()}
