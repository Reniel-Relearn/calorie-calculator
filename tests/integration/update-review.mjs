import { strict as assert } from "node:assert";
import { chromium, firefox, webkit } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const origin = "http://127.0.0.1:5197/";
for (const name of process.argv.slice(2).length ? process.argv.slice(2) : ["chrome"]) {
  const browser = await ({firefox,webkit}[name] ?? chromium).launch(["chrome","msedge"].includes(name) ? {channel:name} : {});
  const errors = [];
  try {
    const context = await browser.newContext({ viewport:{width:486,height:864},reducedMotion:"reduce" });
    context.setDefaultTimeout(6500);
    context.on("page", p => p.on("pageerror", error => {errors.push(error.message);console.error(error.message)}));
    const control = await context.newPage();
    const page = await context.newPage();
    const action = id => control.click("#"+id);
    const mode = value => control.selectOption("#mode",value);
    const click = id => page.click("#"+id);
    const visible = (id, state="visible") => page.waitForSelector("#"+id,{state});
    const tab = id => page.click("nav [data-navigate="+id+"]");
    const notice = "update-notice";
    const edit = () => page.click('#daily-log-list button[aria-label^="Edit "]');
    const layout = () => page.evaluate(() => [document.body.scrollHeight, ...[".site-header",".daily-summary","nav"].map(s=>document.querySelector(s).getBoundingClientRect().y)]);
    const reload = async id => {
      await Promise.all([page.waitForEvent("domcontentloaded"),click(id)]);
      await visible("update-notice","hidden");
    };
    async function axe(id) {
      const {violations} = await new AxeBuilder({page}).include("#"+id).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();
      assert.deepEqual(violations.map(v=>[v.id,v.nodes.map(n=>n.target)]),[]);
    }
    await control.goto(origin+"publisher");
    await action("reset");
    await page.goto(origin);
    await visible("daily-content");
    const before = await layout();
    await control.click("[data-build=B]");
    await control.getByText("Live build B").waitFor();
    assert.equal(await page.isVisible("#"+notice),false);
    await action("announce");
    await visible(notice);
    assert.deepEqual(await layout(),before);
    await action("duplicate");
    assert.equal(await page.locator("#update-notice").count(),1);
    const second = await context.newPage();
    await second.goto(origin);
    await second.waitForSelector("#daily-content");
    assert.equal(await second.isVisible("#update-notice"),false);
    await second.close();
    await page.bringToFront();
    for (const appearance of ["Light","Dark","System"]) {
      await click("appearance");
      await page.locator("dialog[open] button").filter({hasText:appearance}).click();
      await visible(notice);
      await axe(notice);
      for(const width of [320,360,375,390,430,486,600,768,1024,1440]) {
        await page.setViewportSize({width,height:864});
        for (const zoom of ["","150%"]) {
          const metrics = await page.evaluate(async zoom=>{
            document.documentElement.style.fontSize=zoom;
            await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
            const box=id=>document.getElementById(id).getBoundingClientRect();
            const bar=box("update-notice");
            const blue=document.querySelector("#update-reload span").getBoundingClientRect();
            const cross=document.querySelector("#update-dismiss svg").getBoundingClientRect();
            const dismiss=box("update-dismiss");
            const centered=(a,b)=>Math.abs(a.top+a.bottom-b.top-b.bottom)<2;
            if (!zoom && (!centered(blue,bar) || !centered(cross,bar) ||
                Math.abs(cross.left+cross.right-dismiss.left-dismiss.right)>=2 ||
                blue.height>bar.height-16 || dismiss.height<44)) {
              throw Error("Unbalanced notification controls at " + innerWidth);
            }
            return [bar.width,bar.height,bar.right,box("appearance").left,
              document.documentElement.scrollWidth,document.getElementById("update-notice").scrollWidth,
              box("update-reload").height,box("update-dismiss").width,bar.bottom,box("appearance").top,bar.left,box("appearance").right];
          },zoom);
          const [w,h,right,theme,total,scroll,height,close] = metrics;
          assert.ok((right<=theme || metrics[8]<=metrics[9] || metrics[10]>=metrics[11]) && total<=width && scroll<=w+1 && height>=44 && close>=44,JSON.stringify({width,zoom,metrics}));
          if (width===486 && !zoom) assert.ok(h>=52 && h<=56 && w>=370 && w<=380);
        }
        await page.evaluate(()=>document.documentElement.style.fontSize="");
      }
      await page.setViewportSize({width:486,height:864});
      if (name==="chrome") await page.screenshot({path:".vercel/update-"+appearance+".png"});
    }
    console.log(name,"notice matrix passed");
    for(const id of ["week","analyze","settings","today"]) {await tab(id);await visible(notice)}
    await edit();
    await page.fill("#log-edit-quantity","203");
    await click("update-reload");
    await visible("update-dialog");
    assert.equal(await page.evaluate(()=>document.activeElement.id),"update-keep");
    if(name==="chrome") await page.screenshot({path:".vercel/update-confirm.png"});
    await axe("update-dialog");
    for (const width of [320,360,375,390,430,486,768,1024,1440]) {
      await page.setViewportSize({width,height:width===320?360:864});
      assert.ok(await page.evaluate(()=>{
        const d=document.querySelector("#update-dialog");
        return d.scrollWidth<=d.clientWidth && d.getBoundingClientRect().bottom<=innerHeight &&
          [...d.querySelectorAll("button")].every(b=>b.getBoundingClientRect().height>=48);
      }));
    }
    await page.setViewportSize({width:486,height:864});
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(()=>document.activeElement.id),"update-discard");
    await page.keyboard.press("Escape");
    await visible("update-dialog","hidden");
    assert.equal(await page.inputValue("#log-edit-quantity"),"203");
    await click("update-reload");
    await click("update-keep");
    assert.equal(await page.evaluate(()=>document.activeElement.id),"log-edit-quantity");
    await click("update-reload");
    await mode("offline");
    await click("update-discard");
    await visible("update-hint");
    assert.equal(await page.inputValue("#log-edit-quantity"),"203");
    await mode("fail");
    await click("update-reload");
    await visible("update-hint");
    assert.equal(await page.inputValue("#log-edit-quantity"),"203");
    await mode("normal");
    await click("update-reload");
    await reload("update-discard");
    await edit();
    assert.equal(await page.inputValue("#log-edit-quantity"),"150");
    await page.fill("#log-edit-quantity","203");
    await control.click("[data-build=C]");
    await control.getByText("Live build C").waitFor();
    await action("announce");
    await visible(notice);
    await mode("reject");
    await click("log-edit-submit");
    await visible("log-edit-error");
    assert.equal(await page.inputValue("#log-edit-quantity"),"203");
    await mode("pending");
    await click("log-edit-submit");
    await visible("update-hint");
    assert.equal(await page.isDisabled("#update-reload"),true);
    await page.waitForSelector("#log-edit-dialog",{state:"hidden",timeout:15000});
    await mode("normal");
    await reload("update-reload");
    await edit();
    assert.equal(await page.inputValue("#log-edit-quantity"),"203");
    await click("log-edit-cancel");
    console.log(name,"edit protection passed");
    await tab("analyze");
    await page.fill("#food-query","rice");
    await control.click("[data-build=A]");
    await control.getByText("Live build A").waitFor();
    await action("announce");
    await visible(notice);
    await tab("week");
    await click("update-reload");
    await visible("update-dialog");
    await page.evaluate(()=>history.back());
    await visible("update-dialog","hidden");
    assert.match(page.url(),/view=week/);
    await tab("analyze");
    assert.equal(await page.inputValue("#food-query"),"rice");
    await page.fill("#food-query","");
    await page.locator("#advanced-input-form").evaluate(f=>f.closest("details").open=true);
    await page.fill("#advanced-food","rice");
    await click("update-reload");
    await click("update-keep");
    assert.equal(await page.inputValue("#advanced-food"),"rice");
    await page.fill("#advanced-food","");
    await click("update-dismiss");
    await tab("settings");
    await page.click("[data-setting=about]");
    await click("update-check");
    await visible(notice);
    await page.keyboard.press("Escape");
    await page.click("[data-setting=weightKg]");
    await page.fill("#settings-weight-kg","75");
    await click("settings-profile-submit");
    await visible("pending-edits");
    await click("update-reload");
    await click("update-keep");
    await visible("pending-edits");
    await action("disable");
    await visible(notice,"hidden");
    await action("announce");
    await visible(notice);
    await click("update-reload");
    await reload("update-discard");
    await visible("settings-heading");
    assert.match(page.url(),/view=settings/);
    await page.click("[data-setting=weightKg]");
    assert.equal(Number(await page.inputValue("#settings-weight-kg")),70);
    await page.fill("#settings-weight-kg","74");
    await click("settings-profile-submit");
    await page.click("#pending-edits .button--primary");
    await click("settings-life-stage-confirmation");
    await click("settings-profile-submit");
    await visible("edit-sheet","hidden");
    await control.click("[data-build=B]");
    await control.getByText("Live build B").waitFor();
    await action("announce");
    await reload("update-reload");
    await page.click("[data-setting=weightKg]");
    assert.equal(Number(await page.inputValue("#settings-weight-kg")),74);
    assert.deepEqual(errors,[]);
    console.log(name,"updates passed");
  } finally { await browser.close(); }
}
