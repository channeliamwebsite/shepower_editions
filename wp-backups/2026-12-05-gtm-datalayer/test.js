// Live dataLayer test. All form submissions are intercepted and answered locally: nothing reaches the server.
const { chromium, devices } = require('playwright'); const fs = require('fs');
const URL0 = process.argv[2] || 'https://shepower.in/';
const PII = ['[TEST] GTM Person', 'gtm-test@example.invalid', '9000000001', 'GTM Test Org'];
let ajaxMode = 'success';
const OK = { success: true, data: { message: 'ok', data: { actionResults: [] } } };
const ERR = { success: false, data: { message: 'Simulated server error' } };

async function run(b, label, ctxOpts, desktop) {
  const ctx = await b.newContext(ctxOpts); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  const sent = [];
  await p.route('**/admin-ajax.php*', async r => {
    if (r.request().method() !== 'POST') return r.continue();
    const body = r.request().postData() || '';
    if (!body.includes('atomic_forms_send_form')) return r.abort();
    sent.push(ajaxMode);
    if (ajaxMode === 'abort') return r.abort();
    return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(ajaxMode === 'success' ? OK : ERR) });
  });
  await p.goto(URL0 + (URL0.includes('?') ? '&' : '?') + 'cb=' + Date.now() + '&utm_source=test&email=leak@example.invalid', { waitUntil: 'networkidle', timeout: 90000 });
  await p.evaluate(() => { document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href]'); if (a && /^https?:/.test(a.href) && new URL(a.href).hostname !== location.hostname) e.preventDefault(); }); });
  const dl = async () => p.evaluate(() => (window.dataLayer || []).filter(x => x && x.event && !/^gtm\./.test(x.event)).map(x => JSON.parse(JSON.stringify(x))));
  const step = {}; let seen = 0;
  const mark = async (name) => { const all = await dl(); step[name] = all.slice(seen); seen = all.length; };
  await mark('load');

  // scroll depth (scroll down twice)
  for (let k = 0; k < 2; k++) { for (let y = 0; y < 30000; y += 700) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(60); } await p.waitForTimeout(400); await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300); }
  await mark('scroll x2');

  // focus areas
  const det = i => p.locator('.js-focus-accordion details').nth(i);
  await det(2).locator('summary').scrollIntoViewIfNeeded(); await p.waitForTimeout(400); await mark('focus scrolled');
  if (desktop) { await det(2).locator('summary').hover(); await p.waitForTimeout(600); await det(2).locator('summary').hover(); await p.waitForTimeout(300); await mark('focus hover track3 (twice)'); }
  await det(4).locator('summary').click(); await p.waitForTimeout(600); await mark('focus click track5');

  // track 7 CTA -> popup 69
  if (!(await det(6).evaluate(d => d.open))) { await det(6).locator('summary').click(); await p.waitForTimeout(500); }
  await mark('open track7');
  await det(6).locator('a[href*="elementor-action"]').click(); await p.waitForTimeout(1500); await mark('track7 register click');
  const m = p.locator('#elementor-popup-modal-69');
  // tabs
  await m.getByRole('tab', { name: /Partner/ }).click(); await p.waitForTimeout(400);
  await m.getByRole('tab', { name: /Partner/ }).click(); await p.waitForTimeout(400); await mark('partner tab x2');
  await m.getByRole('tab', { name: /Delegate/ }).click(); await p.waitForTimeout(400); await mark('delegate tab');
  const f = m.locator('form[data-id="2efdb6c5"]');
  // invalid submit (empty)
  await f.locator('button[type="submit"]').click(); await p.waitForTimeout(500); await mark('invalid submit (empty)');
  await f.locator('input[type="text"]').first().fill(PII[0]); await f.locator('input[type="text"]').first().type('x'); await mark('typing name');
  await f.locator('input[type="email"]').fill(PII[1]); await f.locator('input[type="tel"]').fill(PII[2]);
  const texts = f.locator('input[type="text"]'); for (let i = 1; i < await texts.count(); i++) await texts.nth(i).fill(PII[3]);
  await mark('fill rest');
  ajaxMode = 'error'; await f.locator('button[type="submit"]').click(); await p.waitForTimeout(1500); await mark('submit -> server error');
  ajaxMode = 'abort'; await f.locator('button[type="submit"]').click(); await p.waitForTimeout(1500); await mark('submit -> network failure');
  ajaxMode = 'success'; await f.locator('button[type="submit"]').click(); await p.waitForTimeout(1500); await mark('submit -> success');
  await p.keyboard.press('Escape'); await p.waitForTimeout(800);

  // masterclass Thrissur
  const mc = p.locator('[data-id="4e527456"] a[href*="elementor-action"]').nth(1);
  await mc.scrollIntoViewIfNeeded(); await mc.click(); await p.waitForTimeout(1500); await mark('masterclass card 2 click');
  const mf = p.locator('#elementor-popup-modal-287 form');
  await mf.locator('input[type="text"]').first().fill(PII[0]); await mark('mc typing');
  await mf.locator('input[type="tel"], input[type="number"]').first().fill(PII[2]).catch(()=>{});
  await mf.locator('input[type="email"]').fill(PII[1]);
  ajaxMode = 'success'; await mf.locator('button[type="submit"]').click(); await p.waitForTimeout(1500); await mark('mc submit -> success');
  await p.keyboard.press('Escape'); await p.waitForTimeout(800);
  // header CTA reopen 69 (popup open again, fresh form_start allowed)
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(400);
  const hdr = p.locator('header a[href*="elementor-action"]:visible, [data-elementor-type="header"] a[href*="elementor-action"]:visible').first();
  if (await hdr.count()) { await hdr.click(); await p.waitForTimeout(1500); await mark('header CTA'); await p.keyboard.press('Escape'); await p.waitForTimeout(600); }

  // outbound + whatsapp (test anchor injected)
  const soc = p.locator('footer a[href*="linkedin"], [data-elementor-type="footer"] a[href*="linkedin"]').first();
  await soc.scrollIntoViewIfNeeded(); await soc.click(); await p.waitForTimeout(400); await mark('footer linkedin click');
  await p.evaluate(() => { const a = document.createElement('a'); a.href = 'https://wa.me/910000000000?text=hi'; a.textContent = 'WA test'; a.id = 'wa-test'; a.style.cssText = 'position:fixed;top:5px;left:5px;z-index:999999;background:#fff'; document.body.appendChild(a); });
  await p.locator('#wa-test').click(); await p.waitForTimeout(300); await mark('whatsapp test link');

  const all = await dl(); const txt = JSON.stringify(all);
  const out = { label, errs, ajaxCalls: sent, piiLeak: PII.concat(['leak@example.invalid']).filter(s => txt.includes(s)), steps: {} };
  for (const k in step) out.steps[k] = step[k].map(e => { const o = {}; for (const kk in e) if (e[kk] !== undefined && kk !== 'page_title') o[kk] = kk === 'page_location' ? e[kk].replace(/cb=\d+&?/, '') : e[kk]; return o; });
  await ctx.close(); return out;
}
(async () => {
  const b = await chromium.launch(); const res = [];
  res.push(await run(b, 'desktop 1440', { viewport: { width: 1440, height: 900 }, userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131' }, true));
  res.push(await run(b, 'mobile 390', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile/15E148 Safari/604.1' }, false));
  fs.writeFileSync(process.argv[3] || '/home/user/build/gtm/test-result.json', JSON.stringify(res, null, 1)); await b.close();
  for (const r of res) { console.log('\n#####', r.label, 'errs', r.errs, 'ajax', r.ajaxCalls, 'PII leak', r.piiLeak); for (const k in r.steps) console.log(' --', k, ':', r.steps[k].map(e => e.event + JSON.stringify(Object.fromEntries(Object.entries(e).filter(([kk]) => !['event', 'page_location'].includes(kk))))).join(' | ') || '(none)'); }
})();
