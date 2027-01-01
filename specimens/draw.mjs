// Draws the specimens into public/specimens: npm i --no-save opentype.js playwright && node specimens/draw.mjs
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import opentype from 'opentype.js';
import { chromium } from 'playwright';
import { createPosters, W, H } from './posters.mjs';

const root = new URL('../', import.meta.url);
const version = (await readFile(new URL('font-version', root), 'utf8')).trim();
const file = await readFile(new URL(`public/fonts/OnKawara-Regular-${version}.otf`, root));
const font = opentype.parse(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength));
const css = await readFile(new URL('specimens/posters.css', root), 'utf8');

/** Runs in the page: a period for every day, larger the more of it is inside the letters. */
function placeDots({ count, columns, pitch, x, y, letters, period, on, off, W, H }) {
  const samples = 4; // per period, in both directions
  const width = columns * samples;
  const height = Math.ceil(count / columns) * samples;
  const context = Object.assign(document.createElement('canvas'), { width, height }).getContext('2d');
  context.scale(samples / pitch, samples / pitch);
  context.translate(-x, -y);
  context.fill(new Path2D(letters));
  const { data } = context.getImageData(0, 0, width, height);

  const dots = Array.from({ length: count }, (_, day) => {
    const column = day % columns;
    const row = Math.floor(day / columns);
    let ink = 0;
    for (let i = 0; i < samples ** 2; i++) {
      const px = column * samples + (i % samples);
      const py = row * samples + Math.floor(i / samples);
      ink += data[(py * width + px) * 4 + 3] / 255 / samples ** 2;
    }
    const inside = ink > 0.25;
    const size = pitch * (inside ? 0.5 + 0.38 * ink : 0.42);
    const place = `translate(${x + (column + 0.5) * pitch} ${y + (row + 0.5) * pitch}) scale(${size})`;
    return `<use href="#period" transform="${place}" ${inside ? `fill="${on}"` : `fill="${off}" fill-opacity=".45"`}/>`;
  });
  document.body.insertAdjacentHTML(
    'afterbegin',
    `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs><path id="period" d="${period}"/></defs>${dots.join('')}</svg>`
  );
}

/** Runs in the page: half the size for on the website, as lossless webp. */
async function shrink(png, width, height) {
  const blob = await (await fetch(`data:image/png;base64,${png}`)).blob();
  const image = await createImageBitmap(blob, { resizeWidth: width, resizeHeight: height, resizeQuality: 'high' });
  const canvas = Object.assign(document.createElement('canvas'), { width, height });
  canvas.getContext('2d').drawImage(image, 0, 0);
  return canvas.toDataURL('image/webp', 1).split(',')[1];
}

const out = new URL('public/specimens/', root);
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
await Promise.all(
  Object.entries(createPosters(font)).map(async ([name, poster], i) => {
    const { bg, html, dots } = poster();
    const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
    await page.setContent(`<!doctype html><style>${css}</style><body style="background:${bg}">${html}`);
    if (dots) await page.evaluate(placeDots, { ...dots, W, H });
    const png = await page.screenshot();
    const webp = await page.evaluate(`(${shrink})('${png.toString('base64')}', ${W}, ${H})`);
    const file = `specimen-${i + 1}-${name}`;
    await writeFile(new URL(`${file}.png`, out), png);
    await writeFile(new URL(`${file}.webp`, out), webp, 'base64');
  })
);
await browser.close();
