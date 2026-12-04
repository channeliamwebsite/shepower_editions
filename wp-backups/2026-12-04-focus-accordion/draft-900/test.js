const { chromium } = require('playwright');
const fs=require('fs');
const url=process.argv[2]||JSON.parse(fs.readFileSync('fa2/preview.json')).url;
const UA='Mozilla/5.0 (compatible; ShePowerAdmin/1.0)';
const st=()=>{const ds=[...document.querySelectorAll('.js-focus-accordion > details')];return ds.map(d=>d.open?1:0).join('');};
const panelInfo=()=>{const d=document.querySelector('.js-focus-accordion > details[open]');if(!d)return null;const c=d.querySelector('.e-accordion-item-content-base');const r=c.getBoundingClientRect();const img=c.querySelector('img');
  return {h3:d.querySelector('h3').textContent.trim(),vis:r.width>0&&getComputedStyle(c).opacity,img:img.currentSrc.split('/').pop().slice(0,22),imgLoaded:img.complete&&img.naturalWidth>0,x:Math.round(r.x),w:Math.round(r.width)};};
(async()=>{
 const b=await chromium.launch(); const R={};
 async function page(w){const p=await b.newPage({viewport:{width:w,height:900},userAgent:UA});const errs=[];p.on('pageerror',e=>errs.push(e.message));
   await p.goto(url,{waitUntil:'networkidle',timeout:90000});await p.locator('.js-focus-accordion').scrollIntoViewIfNeeded();await p.waitForTimeout(500);return [p,errs];}
 // Desktop
 {const [p,errs]=await page(1440); const r=R.desktop={initial:await p.evaluate(st)}; const sums=p.locator('.js-focus-accordion > details > summary');
  r.hover=[]; for(let i=0;i<8;i++){await sums.nth(i).hover();await p.waitForTimeout(450);r.hover.push([await p.evaluate(st),await p.evaluate(panelInfo)]);}
  await sums.nth(5).hover(); await p.waitForTimeout(300); await sums.nth(5).click(); await p.waitForTimeout(300); r.clickOpenStays=await p.evaluate(st);
  await p.mouse.move(1300,880); await sums.nth(0).focus(); await p.waitForTimeout(300); r.focus0=await p.evaluate(st);
  r.tabSeq=[]; for(let k=0;k<3;k++){await p.keyboard.press('Tab'); await p.waitForTimeout(400); const t=await p.evaluate(()=>document.activeElement.tagName+':'+document.activeElement.textContent.trim().slice(0,30)); r.tabSeq.push(t); if(t.startsWith('SUMMARY'))break;} r.tabTo=await p.evaluate(()=>[document.activeElement.tagName,document.activeElement.closest('details')?.querySelector('h3')?.textContent]); r.afterTab=await p.evaluate(st);
  await p.keyboard.press('Enter'); await p.waitForTimeout(300); r.afterEnter=await p.evaluate(st);
  await p.keyboard.press('Shift+Tab'); await p.waitForTimeout(300); r.afterShiftTab=await p.evaluate(st);
  await sums.nth(2).hover(); await p.waitForTimeout(500); await p.locator('[data-id="3e927bd9"]').screenshot({path:'fa2/t-desktop-03.png'});
  r.overflow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth); r.errs=errs;
  // registration from track 3
  r.panelBeforeClick=await p.evaluate(()=>document.querySelector('.js-focus-accordion > details[open] h3').textContent);
  await p.locator('.js-focus-accordion > details[open] .js-fa-register-track').click(); await p.waitForTimeout(1500);
  r.panelAtClick=await p.evaluate(()=>document.querySelector('.js-focus-accordion > details[open] h3').textContent);
  r.register=await p.evaluate(()=>{const m=document.querySelector('.elementor-popup-modal');if(!m)return 'no popup';const s=m.querySelector('select');return {popupVisible:getComputedStyle(m).display!=='none',selected:s?s.options[s.selectedIndex].textContent.trim():'no select'};});
  await p.close();}
 // Tablet / mobile
 for (const [n,w] of [['tablet',820],['m440',440],['mobile',390]]) {
  const [p,errs]=await page(w); const r=R[n]={initial:await p.evaluate(st)}; const sums=p.locator('.js-focus-accordion > details > summary');
  await sums.nth(3).hover(); await p.waitForTimeout(300); r.hoverNoChange=await p.evaluate(st);
  await sums.nth(3).click(); await p.waitForTimeout(500); r.click4=await p.evaluate(st); r.panel=await p.evaluate(panelInfo);
  await sums.nth(3).click(); await p.waitForTimeout(400); r.click4again=await p.evaluate(st);
  await sums.nth(6).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(400); r.keyEnter7=await p.evaluate(st);
  await p.keyboard.press(' '); await p.waitForTimeout(400); r.keySpace7=await p.evaluate(st);
  await sums.nth(0).click(); await p.waitForTimeout(500);
  await p.locator('[data-id="3e927bd9"]').screenshot({path:`fa2/t-${n}.png`});
  r.overflow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
  r.secH=await p.evaluate(()=>Math.round(document.querySelector('[data-id="3e927bd9"]').getBoundingClientRect().height));
  await p.locator('.js-focus-accordion > details[open] .js-fa-register-track').click(); await p.waitForTimeout(1500);
  r.register=await p.evaluate(()=>{const m=document.querySelector('.elementor-popup-modal');if(!m)return 'no popup';const s=m.querySelector('select');return {selected:s?s.options[s.selectedIndex].textContent.trim():'no select'};});
  r.errs=errs; await p.close();}
 console.log(JSON.stringify(R,null,0).replace(/\],\[/g,'],\n['));
 fs.writeFileSync('fa2/test-result.json',JSON.stringify(R,null,1)); await b.close();
})();
