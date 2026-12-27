#!/usr/bin/env node
// HTML -> brend uslubidagi PNG/PDF + sifat tekshiruvi.
// node render.mjs dizayn.html --format ig-post,story [--out dizayn] [--brand brand.json] [--pdf]
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// [eni, bo'yi, xavfsiz zona: tepa, o'ng, past, chap, eng kichik matn, piksel zichligi]
const FORMATS = {
  'ig-post':     [1080, 1350, [80, 80, 80, 80], 28, 1],
  'ig-square':   [1080, 1080, [80, 80, 80, 80], 28, 1],
  'story':       [1080, 1920, [250, 80, 340, 80], 32, 1],
  'reels-cover': [1080, 1920, [300, 90, 340, 90], 44, 1],
  'yt-thumb':    [1280, 720, [48, 56, 48, 56], 44, 1],
  'cover-16x9':  [1920, 1080, [90, 100, 90, 100], 40, 1],
  'ad-wide':     [1200, 628, [48, 56, 48, 56], 26, 1],
  'a5':          [559, 794, [38, 38, 38, 38], 11, 4],
  'a4':          [794, 1123, [48, 48, 48, 48], 13, 3.125],
  'a3':          [1123, 1587, [64, 64, 64, 64], 18, 3.125],
};

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i < 0 ? d : args[i + 1]; };
const input = args[0];
const formats = opt('format', 'ig-post').split(',');
const bad = formats.filter(f => !FORMATS[f]);
if (!input || input.startsWith('--') || !fs.existsSync(input) || bad.length) {
  console.error(bad.length ? `Noma'lum format: ${bad}` : 'HTML fayl topilmadi.');
  console.error('Formatlar: ' + Object.keys(FORMATS).join(', '));
  process.exit(2);
}
const here = path.dirname(fileURLToPath(import.meta.url));
const brandPath = path.resolve(opt('brand', fs.existsSync('brand.json') ? 'brand.json' : path.join(here, '../assets/brand.json')));
const brand = JSON.parse(fs.readFileSync(brandPath, 'utf8'));
const rel = f => path.resolve(path.dirname(brandPath), f);
const out = path.resolve(opt('out', 'dizayn'));
fs.mkdirSync(out, { recursive: true });

const require = createRequire(import.meta.url);
let pw;
try { pw = require('playwright'); }
catch { pw = require(path.join(execSync('npm root -g').toString().trim(), 'playwright')); }

const kebab = s => s.replace(/[A-Z]/g, c => '-' + c.toLowerCase());
const faces = brand.fonts.files.map(f => {
  if (!fs.existsSync(rel(f.file))) { console.error('Shrift fayli yo\'q: ' + rel(f.file)); process.exit(2); }
  // data URI: file:// cheklovlariga bog'liq bo'lmaydi
  return `@font-face{font-family:"${f.family}";font-weight:${f.weight};src:url(data:font/ttf;base64,${fs.readFileSync(rel(f.file)).toString('base64')})}`;
}).join('');
const logos = ['logo', 'logoOnDark'].filter(k => brand[k])
  .map(k => `--${kebab(k)}:url("${pathToFileURL(rel(brand[k]))}");`).join('');

const browser = await pw.chromium.launch();
const base = path.basename(input).replace(/\.html?$/, '');
let problems = 0;
if (brand.status === 'namuna') console.log('! Brend hali kiritilmagan: namuna ranglari ishlatildi.');

for (const name of formats) {
  const [w, h, safe, minText, scale] = FORMATS[name];
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  const issues = new Set();
  page.on('requestfailed', r => issues.add('Yuklanmadi: ' + r.url().slice(0, 120)));
  await page.goto(pathToFileURL(path.resolve(input)).href);
  const css = `${faces}
    :root{${Object.entries(brand.colors).map(([k, v]) => `--${kebab(k)}:${v};`).join('')}${logos}
      --font-heading:"${brand.fonts.heading}";--font-body:"${brand.fonts.body}";
      --w:${w}px;--h:${h}px;--safe-top:${safe[0]}px;--safe-right:${safe[1]}px;--safe-bottom:${safe[2]}px;--safe-left:${safe[3]}px}
    @page{size:${w}px ${h}px;margin:0}
    *{box-sizing:border-box;margin:0;-webkit-print-color-adjust:exact}
    body{width:${w}px;font-family:var(--font-body)}
    .slide{position:relative;width:${w}px;height:${h}px;overflow:hidden;break-after:page}
    .slide:last-of-type{break-after:auto}`;
  await page.evaluate(async ([css, name]) => {
    document.documentElement.dataset.format = name;
    const s = document.createElement('style'); s.textContent = css; document.head.prepend(s);
    // o' g' -> oʻ gʻ (faqat o'zbekcha matnda; inglizcha bo'lakka lang="en" qo'yiladi)
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = tw.nextNode());) {
      if (n.parentElement.closest('style,script') || !n.parentElement.closest('[lang]')?.lang.startsWith('uz')) continue;
      n.data = n.data.replace(/([oOgG])['’‘`ʼ´]/g, '$1ʻ').replace(/(\p{L})['‘`´ʼ](?=\p{L})/gu, '$1’');
    }
    await document.fonts.ready;
    await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
  }, [css, name]);

  const found = await page.evaluate(([w, h, safe, minText]) => {
    const res = [], slides = [...document.querySelectorAll('.slide')];
    if (!slides.length) res.push('.slide elementi yo\'q');
    slides.forEach((sl, i) => {
      const o = sl.getBoundingClientRect(), items = [], tol = w * .015; // optik tekislashga ruxsat
      const tw = document.createTreeWalker(sl, NodeFilter.SHOW_TEXT);
      for (let n; (n = tw.nextNode());) {
        const el = n.parentElement;
        if (!n.data.trim() || el.closest('style,script,[data-decor]')) continue;
        const cs = getComputedStyle(el);
        if (cs.visibility === 'hidden' || cs.display === 'none') continue;
        const r = document.createRange(); r.selectNodeContents(n);
        const fs = parseFloat(cs.fontSize);
        const label = `${i + 1}-slayd "${n.data.trim().slice(0, 28)}"`;
        if (fs < minText) res.push(`${label}: matn mayda (${fs}px, kamida ${minText}px)`);
        const rects = [...r.getClientRects()].map(q => {
          // qator qutisi emas, taxminiy harf balandligi
          const pad = Math.max(0, (q.height - fs * .8) / 2);
          return { l: q.left - o.left, r: q.right - o.left, t: q.top - o.top + pad, b: q.bottom - o.top - pad };
        });
        if (rects.some(q => q.l < -1 || q.t < -1 || q.r > w + 1 || q.b > h + 1)) res.push(`${label}: kadrdan chiqib ketgan`);
        else if (rects.some(q => q.l < safe[3] - tol || q.t < safe[0] - tol || q.r > w - safe[1] + tol || q.b > h - safe[2] + tol))
          res.push(`${label}: xavfsiz zonadan tashqarida`);
        for (let p = el; p && p !== sl; p = p.parentElement) {
          if (getComputedStyle(p).overflow === 'hidden' && (p.scrollHeight > p.clientHeight + 2 || p.scrollWidth > p.clientWidth + 2)) { res.push(`${label}: qirqilgan`); break; }
        }
        items.push({ n, rects, label });
      }
      for (let a = 0; a < items.length; a++) for (let b = a + 1; b < items.length; b++)
        if (items[a].rects.some(p => items[b].rects.some(q => Math.min(p.r, q.r) - Math.max(p.l, q.l) > 3 && Math.min(p.b, q.b) - Math.max(p.t, q.t) > 3)))
          res.push(`${items[a].label} va ${items[b].label}: matnlar ustma-ust`);
    });
    return res;
  }, [w, h, safe, minText]);
  found.forEach(x => issues.add(x));

  // Haqiqatda qaysi shrift chizganini Chromium'dan so'raymiz: yetishmagan harf begona shriftda chiqadi
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument');
  const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '.slide, .slide *' });
  for (const nodeId of nodeIds) {
    const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
    for (const f of fonts) if (!f.isCustomFont) issues.add(`Brendga kirmagan shrift: ${f.familyName} (${f.glyphCount} ta belgi). Harf shriftda yo'q yoki font-family noto'g'ri`);
  }

  const slides = await page.$$('.slide');
  for (let i = 0; i < slides.length; i++) {
    const file = path.join(out, `${base}-${name}${slides.length > 1 ? '-' + String(i + 1).padStart(2, '0') : ''}.png`);
    await slides[i].screenshot({ path: file });
    console.log(file);
  }
  if (args.includes('--pdf')) {
    const file = path.join(out, `${base}-${name}.pdf`);
    await page.pdf({ path: file, preferCSSPageSize: true, printBackground: true });
    console.log(file);
  }
  issues.forEach(x => console.log(`  [${name}] ${x}`));
  problems += issues.size;
  await page.close();
}
await browser.close();
console.log(problems ? `${problems} ta muammo topildi.` : 'Texnik tekshiruv: muammo yo\'q.');
process.exit(problems ? 1 : 0);
