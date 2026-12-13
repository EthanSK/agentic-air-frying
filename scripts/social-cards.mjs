// node scripts/social-cards.mjs uses Chrome and ImageMagick. Re-export the Hall of Fame
// after updating its template, as for any other site change. — GPT-6.3 Astra
import { execFileSync as run } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const work = mkdtempSync(join(tmpdir(), 'social-'));
const site = join(work, 'site');
const read = file => readFileSync(file, 'utf8');

function render(html, filename) {
  const page = join(site, 'card.html');
  const png = join(work, 'card.png');
  writeFileSync(page, '<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="styles.css">' + html);
  run(chrome, ['--headless', '--disable-background-networking', '--no-first-run', '--hide-scrollbars',
    '--user-data-dir=' + join(work, 'profile'), '--window-size=1200,630', '--force-device-scale-factor=1',
    '--virtual-time-budget=1500', '--screenshot=' + png, pathToFileURL(page).href]);
  const image = run('magick', [png, '-strip', '-sampling-factor', '4:4:4', '-quality', '92', 'jpg:-']);
  writeFileSync('docs/' + filename, image);
  return filename + '?v=' + createHash('sha256').update(image).digest('hex').slice(0, 12);
}

const cards = [
  ['index', 'salmon-potato-slices', 'Salmon, asparagus, roast potatoes and tomatoes in two air fryer drawers.'],
  ['setup', 'fingerbot-on-cosori-v2', 'A small device attached to the start button of a two-drawer air fryer.'],
  ['favourites', 'order-mirroring', 'A laptop showing a shopping list.'],
  ['hall-of-fame', 'hall-of-fame-featured', 'Golden chips with roasted tomatoes and red peppers.'],
];

try {
  cpSync('docs', site, { recursive:true });
  for (const [slug, photo, alt] of cards) {
    const path = (slug === 'hall-of-fame' ? 'scripts/' : 'docs/') + slug + '.html';
    const source = read(path);
    const brand = source.match(/<a class="brand".*?<\/a>/)[0];
    const title = source.match(/<h1 .*?<\/h1>/)[0];
    const canonical = source.match(/<link rel="canonical" href="([^"]+)"/)[1];
    const art = render(`
      <style>
        body { background-image:url(assets/tiles.svg); background-size:128px;
          display:block; width:1200px; height:630px; position:relative; }
        article { position:absolute; inset:60px 465px 60px 62px; padding:48px 94px 48px 52px;
          display:flex; flex-direction:column; background:var(--flour); transform:rotate(-1.6deg);
          border-radius:7px; box-shadow:0 13px 22px rgb(var(--shadow) / .15); }
        .brand { font-size:41px; gap:25px; padding:0 0 29px 11px;
          border-bottom:3px dashed var(--perforation); color:var(--ink) }
        .basket-mark { transform:scale(1.8) }
        h1 { margin:auto 0; font-size:${slug === 'index' ? 92 : 104}px; }
        h1 em { display:block; font-style:normal; color:var(--tomato) }
        img { position:absolute; right:68px; top:57px; width:503px; height:520px;
          object-fit:cover; object-position:${slug === 'setup' ? '78%' : '50%'} center;
          transform:rotate(4deg); border:16px solid var(--flour); border-bottom-width:44px;
          box-shadow:0 12px 32px rgb(var(--shadow) / .24); }
        body::after { content:''; position:absolute; right:225px; top:31px; width:188px;
          height:55px; transform:rotate(9deg); background:var(--butter); opacity:.87; }
      </style>
      <article>${brand}${title}</article><img src="assets/${photo}.webp" alt="">
    `, 'assets/social-' + slug + '.jpg');
    const url = new URL(art, canonical).href;
    const block = /  <meta property="og:image"[\s\S]*?  <meta name="twitter:card" content="summary_large_image">/;
    if (!block.test(source)) throw Error('Missing preview tags in ' + path);
    writeFileSync(path, source.replace(block, `  <meta property="og:image" content="${url}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${alt}">
  <meta name="twitter:image" content="${url}">
  <meta name="twitter:image:alt" content="${alt}">
  <meta name="twitter:card" content="summary_large_image">`));
  }
} finally {
  rmSync(work, { recursive:true, force:true });
}
