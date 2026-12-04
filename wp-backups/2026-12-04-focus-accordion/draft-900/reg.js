const { chromium } = require('playwright'); const fs=require('fs');
const url=JSON.parse(fs.readFileSync('fa2/preview.json')).url;
(async()=>{const b=await chromium.launch(); const out={};
for (const [n,w] of [['desktop',1440],['mobile',390]]) { const p=await b.newPage({viewport:{width:w,height:900},userAgent:'Mozilla/5.0 (compatible; ShePowerAdmin/1.0)'});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(url,{waitUntil:'networkidle',timeout:90000}); const sums=p.locator('.js-focus-accordion > details > summary'); out[n]=[];
 for (let t=0;t<8;t++){ await sums.nth(t).scrollIntoViewIfNeeded();
  if(n==='desktop'){await sums.nth(t).hover(); await p.waitForTimeout(400);} else { if(!(await p.evaluate(i=>document.querySelectorAll('.js-focus-accordion > details')[i].open,t))) await sums.nth(t).click(); await p.waitForTimeout(500);}
  const sb=await sums.nth(t).boundingBox(); if(n==='desktop') await p.mouse.move(1100,sb.y+sb.height/2,{steps:10});
  const btn=p.locator('.js-focus-accordion > details[open] .js-fa-register-track'); await btn.scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
  const bb=await btn.boundingBox();
  await p.mouse.move(bb.x+bb.width/2,bb.y+bb.height/2,{steps:20}); await p.waitForTimeout(300);
  const h=await p.evaluate(()=>document.querySelector('.js-focus-accordion > details[open] h3').textContent.trim());
  await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(1400);
  const sel=await p.evaluate(()=>{const m=document.querySelector('.elementor-popup-modal');const s=m&&getComputedStyle(m).display!=='none'&&m.querySelector('select');return s?s.options[s.selectedIndex].textContent.replace(/&amp;/g,'&').replace(/^\d+ — /,'').trim():'no popup'});
  out[n].push((h===sel?'OK ':'MISMATCH ')+h+' -> '+sel); await p.keyboard.press('Escape'); await p.waitForTimeout(1200);}
 out[n+'Errs']=errs; await p.close();}
console.log(JSON.stringify(out,null,1)); await b.close();})();
