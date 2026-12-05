const { chromium } = require('playwright'); const fs=require('fs');
const url=process.argv[2]||JSON.parse(fs.readFileSync('mc/preview.json')).url; const tag=process.argv[3]||'draft';
(async()=>{const b=await chromium.launch(); const out={};
for (const [n,w] of [['desktop',1440],['tablet',820],['m440',440],['mobile',390]]) {
 const p=await b.newPage({viewport:{width:w,height:900},userAgent:'Mozilla/5.0 (compatible; ShePowerAdmin/1.0)'}); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto(url,{waitUntil:'networkidle',timeout:90000}); const s=p.locator('[data-id="4e527456"]'); await s.scrollIntoViewIfNeeded(); await p.waitForTimeout(1500);
 await p.evaluate(()=>document.querySelectorAll('[data-id="4e527456"] img').forEach(i=>i.loading='eager')); await p.waitForTimeout(1500);
 await s.screenshot({path:`mc/${tag}-${n}.png`});
 out[n]=await p.evaluate(()=>{const s=document.querySelector('[data-id="4e527456"]');return {h:Math.round(s.getBoundingClientRect().height),
   cards:[...s.querySelectorAll('h3, h2, h4')].map(h=>h.textContent.trim()).slice(-3), imgs:[...s.querySelectorAll('img')].map(i=>[i.currentSrc.split('/').pop().slice(0,12),i.naturalWidth>0]),
   intro:[...s.querySelectorAll('p')].map(x=>x.textContent).find(t=>t.includes('Hands-on')), overflow:document.documentElement.scrollWidth-innerWidth,
   allSec:[...document.querySelectorAll('[data-elementor-id] > .e-con, [data-elementor-id] > [data-element_type]')].slice(0,8).map(x=>Math.round(x.getBoundingClientRect().height))};});
 const btn=s.locator('a,button').filter({hasText:'Register'}).nth(1); await btn.scrollIntoViewIfNeeded(); await btn.click(); await p.waitForTimeout(1500);
 out[n].popup=await p.evaluate(()=>{const m=document.querySelector('.elementor-popup-modal');return m?getComputedStyle(m).display:'none'});
 out[n].errs=errs; await p.close();}
console.log(JSON.stringify(out,null,1)); await b.close();})();
