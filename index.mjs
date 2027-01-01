import fs from 'node:fs/promises';
import path from 'node:path';
import pug from 'pug';
import getPalette from './themes.mjs';

const DIST_DIR = './dist';
const VIEWS_DIR = './views';
const PUBLIC_DIR = './public';

async function cleanDist() {
  await fs.rm(DIST_DIR, { recursive: true, force: true });
  await fs.mkdir(DIST_DIR);
}

async function renderViews() {
  const fontVersion = (await fs.readFile('./font-version', 'utf8')).trim();
  const views = (await fs.readdir(VIEWS_DIR)).filter(
    (file) => file.endsWith('.pug') && file !== 'layout.pug'
  );

  await Promise.all(
    views.map(async (view) => {
      const palette = getPalette();
      const firstRoom = view === 'index.pug' ? palette.entrance : palette.rooms[0];
      const html = pug.renderFile(path.join(VIEWS_DIR, view), {
        ...palette,
        barColor: firstRoom.bg,
        fontVersion,
      });
      const target = path.join(DIST_DIR, view.replace('.pug', '.html'));

      await fs.writeFile(target, html);
      console.log(`Rendered ${target}`);
    })
  );
}

async function copyAssets() {
  await fs.cp(PUBLIC_DIR, DIST_DIR, {
    recursive: true,
    filter: (source) => path.basename(source) !== '.DS_Store',
  });
  console.log(`Copied ${PUBLIC_DIR} to ${DIST_DIR}`);
}

await cleanDist();
await renderViews();
await copyAssets();
