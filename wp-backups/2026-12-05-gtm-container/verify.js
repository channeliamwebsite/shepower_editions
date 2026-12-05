const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();
for (const [label,vp,mob] of [['desktop',{width:1440,height:900},false],['mobile',{width:390,height:844},true]]){
for (const u of ['/','/she-power-1-0/','/she-power-2025/','/editions/']){
 const ctx=await b.newContext({viewport:vp,isMobile:mob,hasTouch:mob,userAgent:mob?'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile/15E148 Safari/604.1':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131'}); const p=await ctx.newPage();
 const errs=[]; p.on('pageerror',e=>errs.push(e.message)); const gtm=[];
 p.on('response',r=>{if(r.url().includes('googletagmanager.com'))gtm.push(r.status()+' '+r.url().replace(/^https:\/\/www\.googletagmanager\.com/,'').slice(0,60))});
 p.on('requestfailed',r=>{if(r.url().includes('googletagmanager'))gtm.push('FAILED '+r.failure().errorText)});
 await p.route('**/admin-ajax.php*',async r=>{ if(r.request().method()!=='POST')return r.continue(); if(!(r.request().postData()||'').includes('atomic_forms_send_form')) return r.abort(); return r.fulfill({status:200,contentType:'application/json',body:'{"success":true,"data":{"message":"ok","data":{"actionResults":[]}}}'});});
 await p.goto('https://shepower.in'+u+'?cb='+Date.now(),{waitUntil:'networkidle',timeout:90000}); await p.waitForTimeout(2500);
 let extra='';
 if(u==='/'){ // registration popup flow
   const mc=p.locator('[data-id="4e527456"] a[href*="elementor-action"]').first(); await mc.scrollIntoViewIfNeeded(); await mc.click(); await p.waitForTimeout(1500);
   const f=p.locator('#elementor-popup-modal-286 form'); await f.locator('input[type="text"]').first().fill('[TEST] x'); await f.locator('input[type="email"]').fill('t@example.invalid'); await f.locator('input[type="tel"],input[type="number"]').first().fill('9000000001').catch(()=>{});
   await f.locator('button[type="submit"]').click(); await p.waitForTimeout(1500);
   extra=' popup-ok';
 }
 const r=await p.evaluate(()=>({containers:Object.keys(window.google_tag_manager||{}).filter(k=>/^GTM-/.test(k)), gtmScripts:[...document.scripts].filter(s=>/gtm\.js/.test(s.src)).length, dlArrays:Array.isArray(window.dataLayer), gtmEvents:dataLayer.filter(e=>e.event&&/^gtm\./.test(e.event)).map(e=>e.event), ours:dataLayer.filter(e=>e.event&&!/^gtm\./.test(e.event)).map(e=>e.event)}));
 console.log(label,u,JSON.stringify(r),'net',[...new Set(gtm)],'errs',errs,extra);
 await ctx.close();}}
await b.close();})();
