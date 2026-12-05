const { chromium } = require('playwright');
const URL0='https://shepower.in/?elementor_preview_token=eyJwIjo5MzUsInIiOjk0NCwiZSI6MTc5NjQ0ODgzNH0.yuiTXZnhf2DIddCvszeRicmVKySd9rl_LWbIQyNR1MU';
(async()=>{const b=await chromium.launch();
for (const [label,vp] of [['desktop',{width:1440,height:900}],['mobile',{width:390,height:844}]]){
const p=await b.newPage({viewport:vp,userAgent:'Mozilla/5.0 Chrome/131'}); const errs=[]; p.on('pageerror',e=>errs.push(e.message)); const sent=[];
await p.route('**/admin-ajax.php*',async r=>{ if(r.request().method()!=='POST')return r.continue(); if(!(r.request().postData()||'').includes('atomic_forms_send_form')) return r.abort(); sent.push(1); return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({success:true,data:{message:'ok',data:{actionResults:[]}}})});});
await p.goto(URL0+'&cb='+Date.now(),{waitUntil:'networkidle',timeout:90000});
await p.evaluate(()=>elementorProFrontend.modules.popup.showPopup({id:935})); await p.waitForTimeout(1500);
const m=p.locator('#elementor-popup-modal-935');
await m.getByRole('tab',{name:'Media'}).click(); await p.waitForTimeout(500);
const s=m.locator('select[name="media_type"]'); const f=s.locator('xpath=ancestor::form');
await f.locator('button[type="submit"]').click(); await p.waitForTimeout(400);
await f.locator('input[type="text"]').first().fill('[TEST] GTM Person'); await f.locator('input[type="email"]').fill('gtm-test@example.invalid'); await f.locator('input[type="tel"]').fill('9000000001');
const t=f.locator('input[type="text"]'); for(let i=1;i<await t.count();i++) await t.nth(i).fill('GTM Test Org');
await f.locator('button[type="submit"]').click(); await p.waitForTimeout(500); // blocked: no media type
await s.selectOption('digital'); await f.locator('button[type="submit"]').click(); await p.waitForTimeout(1500);
const ev=await p.evaluate(()=>dataLayer.filter(e=>e.event).map(e=>e.event+' '+JSON.stringify(Object.fromEntries(Object.entries(e).filter(([k,v])=>v!==undefined&&!['event','page_location','page_title'].includes(k))))));
const txt=await p.evaluate(()=>JSON.stringify(dataLayer));
console.log('\n##',label,'ajax sent',sent.length,'errs',errs,'PII', ['GTM Person','gtm-test@','9000000001','GTM Test Org','digital'].filter(x=>txt.includes(x))); ev.forEach(e=>console.log('  ',e));
await p.close();}
await b.close();})();
