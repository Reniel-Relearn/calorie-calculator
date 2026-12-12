import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";

const VIEWPORTS = [[320,568],[360,800],[390,844],[430,932],[768,1024],
  [820,1180],[1024,768],[1280,800],[1440,900],[1920,1080],[1280,600],
  ...(process.env.P11_BROWSER ? [[844,390],[390,400]] : [])];
const records = [];
const keyboardRecords = [];
const seen = new Set();

export async function auditDesignScreen(page, label) {
  if (seen.has(label) || label.endsWith("failure")) return;
  seen.add(label);
  const original = await page.callFunction(function () {
    return { width: innerWidth, height: innerHeight, font: document.documentElement.style.fontSize,
      x: scrollX, y: scrollY, focus: document.activeElement.id };
  });
  const layouts = [];
  try {
    for (const [width,height,font] of [...VIEWPORTS.map(([w,h]) => [w,h,""]),
      [390,844,"32px"],[1280,800,"32px"],[1280,800,"64px"],[640,400,""],[320,200,""]]) {
      await page.setViewport(width,height);
      await page.callFunction(function (font) { document.documentElement.style.fontSize = font; }, [font]);
      const result = await page.callFunction(function () {
        const visible = el => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
        const dialog = document.querySelector("dialog[open]");
        const scope = dialog ?? document;
        const controls = [...scope.querySelectorAll("button,input:not([type=hidden]),select,summary, .primary-navigation a")]
          .filter(el => visible(el) && !el.disabled);
        return {
          overflow: document.documentElement.scrollWidth > innerWidth + 1,
          offenders: [...document.querySelectorAll("body *")].filter(visible).filter(el => el.getBoundingClientRect().right > innerWidth + 1)
            .slice(0,12).map(el => ({id:el.id || el.tagName,right:Math.round(el.getBoundingClientRect().right)})),
          textOverflow: [...document.querySelectorAll("body *")].filter(visible).flatMap(el => [...el.childNodes].filter(n=>n.nodeType===3 && n.textContent.trim()).flatMap(n=>{
            const range=document.createRange(); range.selectNodeContents(n); const rect=range.getBoundingClientRect();
            return rect.right>innerWidth+1 ? [{id:el.id || el.tagName,right:Math.round(rect.right)}] : [];
          })).slice(0,12),
          dialogOverflow: [...document.querySelectorAll("dialog[open]")].filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.id),
          small: controls.filter(el => {
            const target = ["checkbox","radio"].includes(el.type) ? el.closest("label") : el;
            const rect = target?.getBoundingClientRect();
            return !rect || rect.width < 43.5 || rect.height < 43.5;
          }).map(el => el.id || el.tagName),
          panels: [...document.querySelectorAll("section[id],dialog[open],[data-onboarding-step],[data-destination],#profile-loading,#profile-load-error")]
            .filter(visible).map(el => el.id || `onboarding-${el.dataset.onboardingStep}`),
        };
      });
      if (result.overflow) await page.capture("d6-layout-failure");
      assert.equal(result.overflow,false,`${label}: page overflow at ${width}x${height}, font ${font || "default"}: ${JSON.stringify({elements:result.offenders,text:result.textOverflow})}`);
      assert.deepEqual(result.dialogOverflow,[],`${label}: modal overflow at ${width}, font ${font}`);
      assert.deepEqual(result.small,[],`${label}: small controls at ${width}, font ${font}`);
      layouts.push({width,height,font:font || "default",panels:result.panels});
    }
    await page.setViewport(390,844);
    await page.callFunction(function () { document.documentElement.style.fontSize = ""; });
    let textSpacing = null;
    if (process.env.P11_BROWSER) {
      textSpacing = await page.callFunction(async function () {
        const style = document.createElement("style");
        style.textContent = "body * { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; } p { margin-block-end: 2em !important; }";
        document.head.append(style);
        try {
          await new Promise(requestAnimationFrame);
          await new Promise(requestAnimationFrame);
          return { overflow: document.documentElement.scrollWidth > innerWidth + 1,
            dialogs: [...document.querySelectorAll("dialog[open]")].filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.id) };
        } finally { style.remove(); }
      });
      assert.equal(textSpacing.overflow, false, `${label}: user text-spacing overflow`);
      assert.deepEqual(textSpacing.dialogs, [], `${label}: user text-spacing modal overflow`);
    }
    const semantics = await page.callFunction(function () {
      const ids = [...document.querySelectorAll("[id]")].map(el => el.id);
      const visible = el => el.getClientRects().length && getComputedStyle(el).visibility !== "hidden";
      return {
        duplicateIds: ids.filter((id,i) => ids.indexOf(id) !== i),
        brokenReferences: [...document.querySelectorAll("[aria-labelledby],[aria-describedby],[aria-controls],label[for]")].flatMap(el =>
          ["aria-labelledby","aria-describedby","aria-controls","for"].flatMap(attr =>
            (el.getAttribute(attr) ?? "").split(/\s+/).filter(id => id && !document.getElementById(id)).map(id => ({element:el.id || el.tagName,attr,id})))),
        unnamed: [...document.querySelectorAll("input:not([type=hidden]),select,button")].filter(el => visible(el)
          && !(el.labels?.length || el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || el.textContent.trim())).map(el => el.id),
        displayedMains: [...document.querySelectorAll("main")].filter(visible).length,
        positiveTabindex: [...document.querySelectorAll("[tabindex]")].filter(el => Number(el.getAttribute("tabindex"))>0).map(el => el.id),
      };
    });
    assert.deepEqual(semantics.duplicateIds,[],`${label}: duplicate IDs`);
    assert.deepEqual(semantics.brokenReferences,[],`${label}: broken semantic references`);
    assert.deepEqual(semantics.unnamed,[],`${label}: unnamed controls`);
    assert.deepEqual(semantics.positiveTabindex,[],`${label}: positive tab order`);
    assert.equal(semantics.displayedMains,1,`${label}: expected one displayed main`);

    const contrast = await page.callFunction(function () {
      const color = value => {
        const parts = value.match(/[\d.]+/g)?.map(Number);
        return parts?.length >= 3 ? [...parts.slice(0,3),parts[3] ?? 1] : null;
      };
      const blend = (fg,bg) => fg.slice(0,3).map((v,i) => v*fg[3] + bg[i]*(1-fg[3]));
      const light = rgb => rgb.slice(0,3).map(v => { const n=v/255; return n<=.04045?n/12.92:((n+.055)/1.055)**2.4; })
        .reduce((sum,v,i) => sum+v*[.2126,.7152,.0722][i],0);
      const failures=[];
      let minimum=Infinity, count=0;
      for (const el of document.querySelectorAll("body *")) {
        if (!el.getClientRects().length || el.closest(":disabled,svg,script,style") || ![...el.childNodes].some(n => n.nodeType===3 && n.textContent.trim())) continue;
        const style=getComputedStyle(el);
        if (style.visibility==="hidden" || Number(style.opacity)===0) continue;
        // Gradients and images require visual review rather than a false solid-color claim.
        const chain=[]; let node=el, textured=false;
        while(node) {
          const css=getComputedStyle(node);
          if(css.backgroundImage!=="none") textured=true;
          chain.unshift(css.backgroundColor);
          if(color(css.backgroundColor)?.[3]===1) break;
          node=node.parentElement;
        }
        if(textured) continue;
        let background=[255,255,255];
        for(const value of chain) { const rgba=color(value); if(rgba) background=blend(rgba,background); }
        const foreground=color(style.color); if(!foreground) continue;
        const a=light(blend(foreground,background)), b=light(background);
        const ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
        const large=parseFloat(style.fontSize)>=24 || (parseFloat(style.fontSize)>=18.66 && Number(style.fontWeight)>=700);
        count++; minimum=Math.min(minimum,ratio);
        if(ratio < (large?3:4.5)-.01) failures.push({id:el.id || el.tagName,ratio:Number(ratio.toFixed(3)),large});
      }
      return {count,minimum:Number.isFinite(minimum)?minimum:null,failures};
    });
    assert.deepEqual(contrast.failures,[],`${label}: solid-background text contrast`);
    await page.setReducedMotion(true);
    const motion = await page.callFunction(function () {
      return [...document.querySelectorAll(".spinner,.skeleton,.button")].filter(el=>el.getClientRects().length)
        .filter(el=>{const css=getComputedStyle(el); return css.animationName!=="none" || css.transitionDuration.split(",").some(n=>parseFloat(n)>0);}).map(el=>el.id || el.className);
    });
    assert.deepEqual(motion,[],`${label}: reduced motion`);
    await page.setReducedMotion(false);
    records.push({label,layouts,semantics,contrast,textSpacing});
    await saveDesignAudit();
  } finally {
    await page.setReducedMotion(false);
    await page.setViewport(original.width,original.height);
    await page.callFunction(function (original) {
      document.documentElement.style.fontSize=original.font;
      const focus=document.getElementById(original.focus);
      if(focus?.isConnected) focus.focus({preventScroll:true});
      window.scrollTo(original.x,original.y);
    },[original]);
  }
}

export async function auditDialogKeyboard(page,label) {
  const ids = await page.callFunction(function () {
    const dialog=document.querySelector("dialog[open]");
    const controls=[...dialog.querySelectorAll("button,input,select,[tabindex='0']")].filter(el=>!el.disabled && el.getClientRects().length);
    return {first:controls[0].id,last:controls.at(-1).id,focus:document.activeElement.id};
  });
  await page.callFunction(function (id) { document.getElementById(id).focus(); },[ids.last]);
  await page.pressKey("Tab");
  const forward = await page.evaluate('document.querySelector("dialog[open]").contains(document.activeElement) || (document.activeElement === document.body && document.body.tabIndex < 0)');
  assert.equal(forward,true,`${label}: forward focus escaped into background content`);
  await page.callFunction(function (id) { document.getElementById(id).focus(); },[ids.first]);
  await page.pressKey("Tab",true);
  const reverse = await page.evaluate('document.querySelector("dialog[open]").contains(document.activeElement) || (document.activeElement === document.body && document.body.tabIndex < 0)');
  assert.equal(reverse,true,`${label}: reverse focus escaped into background content`);
  await page.callFunction(function () { document.querySelector('#primary-navigation a').focus(); });
  assert.equal(await page.evaluate('document.activeElement.closest("#primary-navigation") === null'),true,`${label}: background navigation is not inert`);
  await page.activate();
  await page.callFunction(function (id) { document.getElementById(id).focus(); },[ids.first]);
  await page.pressKey("Tab");
  assert.equal(await page.evaluate('document.querySelector("dialog[open]").contains(document.activeElement) && parseFloat(getComputedStyle(document.activeElement).outlineWidth)>0'),true,`${label}: visible internal keyboard focus`);
  await page.callFunction(function (id) { document.getElementById(id).focus(); },[ids.focus]);
  keyboardRecords.push({label,type:"native-modal-forward-reverse-and-inert-background; browser chrome permitted"});
}

export async function auditNavigationKeyboard(page) {
  for (const [width,height] of [[390,844],[320,200],[1280,800]]) {
    await page.setViewport(width,height);
    for (const destination of ["today","analyze","week","settings"]) {
      await page.callFunction(function (destination) {
        document.querySelector(`#primary-navigation [data-navigate="${destination}"]`).focus();
      },[destination]);
      await page.pressEnter();
      await page.waitForFunction(function (destination) {
        return document.querySelector('#primary-navigation [aria-current="page"]').dataset.navigate===destination
          && document.activeElement.id===(destination==="settings"?"settings-heading":"destination-title");
      },[destination],"Keyboard destination activation/focus failed.");
      let steps=0;
      for(let index=0;index<12;index++) {
        await page.pressKey("Tab");
        const focus=await page.callFunction(function () {
          const el=document.activeElement;
          if(el===document.body) return {outsideDocument:true};
          const rect=el.getBoundingClientRect();
          const nav=document.getElementById("primary-navigation");
          const bar=nav.getBoundingClientRect();
          const bottom=getComputedStyle(nav).position==="fixed";
          const low=bottom?0:Math.max(0,bar.bottom);
          const high=bottom?bar.top:innerHeight;
          return {id:el.id || el.tagName,top:rect.top,bottom:rect.bottom,low,high,hidden:Boolean(el.closest("[hidden]")),
            outlined:parseFloat(getComputedStyle(el).outlineWidth)>0 || (["checkbox","radio"].includes(el.type) && parseFloat(getComputedStyle(el.closest("label")).outlineWidth)>0),
            exposed:nav.contains(el) || (rect.bottom>low && rect.top<high && rect.right>0 && rect.left<innerWidth)};
        });
        if(focus.outsideDocument) break;
        assert.equal(focus.hidden,false,`Hidden keyboard focus: ${destination}/${focus.id}`);
        assert.equal(focus.outlined,true,`Missing keyboard outline: ${destination}/${focus.id}`);
        assert.equal(focus.exposed,true,`Obscured keyboard focus: ${width}/${destination}/${JSON.stringify(focus)}`);
        steps++;
      }
      keyboardRecords.push({destination,width,height,steps,type:"Enter-and-Tab-visible-unobscured"});
    }
  }
  await page.setViewport(390,844);
  await saveDesignAudit();
}

export async function saveDesignAudit() {
  const directory = process.env.P11_BROWSER ? `${process.env.P11_REPORT_ROOT ?? ".vercel/p11-review"}/${process.env.P11_BROWSER}` : ".vercel/d6-design-review";
  await mkdir(directory,{recursive:true});
  await writeFile(`${directory}/checks.json`,JSON.stringify({
    viewports:VIEWPORTS, reflow:"640px/320px layout equivalents; 200% and 400% root-text checks are separately labeled, not a native-browser-zoom certification",
    records,keyboardRecords,
  },null,2));
}

export async function finalizeDesignAudit({fixtures}) {
  const panels=new Set(records.flatMap(record=>record.layouts.flatMap(layout=>layout.panels)));
  const required=["auth-signed-out","auth-login","auth-signup","auth-forgot-password","auth-verification-pending",
    "auth-reset-requested","auth-update-password","auth-error","state-idle","state-ambiguous","state-needs-amount",
    "state-success","state-not-found","state-invalid","destination-today","destination-analyze","destination-week","destination-settings",
    "log-edit-dialog","log-delete-dialog","settings-delete-dialog",...Array.from({length:5},(_,i)=>`onboarding-${i+1}`)];
  if(fixtures) required.push("auth-session-checking","profile-loading","profile-load-error","state-analyzing");
  assert.deepEqual(required.filter(panel=>!panels.has(panel)),[],"D6 screen/state coverage is incomplete");
  await saveDesignAudit();
  console.log(`D6 design audit passed: ${records.length} screen checkpoints, ${records.reduce((sum,record)=>sum+record.layouts.length,0)} layout checks, ${keyboardRecords.length} keyboard checks.`);
}
