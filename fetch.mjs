// Copy the latest font release from GitHub into the site.
// Usage: npm run fetch
import fs from 'node:fs/promises';

const LATEST_RELEASE = 'https://api.github.com/repos/y-a-v-a/aan-arwok/releases/latest';
const VERSION_FILE = './font-version';
const FONT_TARGET = './public/fonts/OnKawara-Regular';

async function get(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${url} responded with ${response.status}`);
  }
  return response;
}

const release = await (await get(LATEST_RELEASE)).json();
const latest = release.tag_name.replace(/^v/, '');
const current = (await fs.readFile(VERSION_FILE, 'utf8')).trim();

if (latest === current) {
  console.log(`Font is up to date (${current})`);
} else {
  const asset = release.assets.find(({ name }) => name.endsWith('.otf'));
  if (!asset) {
    throw new Error(`Release ${release.tag_name} has no .otf file`);
  }
  const font = Buffer.from(await (await get(asset.browser_download_url)).arrayBuffer());

  // The versioned file is used by the site, the other one is a stable url
  await fs.writeFile(`${FONT_TARGET}-${latest}.otf`, font);
  await fs.writeFile(`${FONT_TARGET}.otf`, font);
  await fs.writeFile(VERSION_FILE, latest);

  console.log(`Font updated from ${current} to ${latest}`);
}
