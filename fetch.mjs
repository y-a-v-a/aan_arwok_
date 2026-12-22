// Copy a font release into the site. The version is read from the file name.
// Releases: https://github.com/y-a-v-a/aan-arwok/releases
// Usage: npm run fetch -- "/path/to/OnKawara-Regular-v0.7.0.otf"
import fs from 'node:fs/promises';
import path from 'node:path';

const VERSION_FILE = './font-version';
const FONT_TARGET = './public/fonts/OnKawara-Regular';

const source = process.argv[2] ?? '';
const newVersion = path.basename(source).match(/-v?(\d+\.\d+\.\d+)\.otf$/)?.[1];
if (!newVersion) {
  console.error('Usage: npm run fetch -- <path to OnKawara-Regular-vX.Y.Z.otf>');
  process.exit(1);
}

const version = (await fs.readFile(VERSION_FILE, 'utf8')).trim();

// The versioned file is used by the site, the other one is a stable url
await fs.copyFile(source, `${FONT_TARGET}-${newVersion}.otf`);
await fs.copyFile(source, `${FONT_TARGET}.otf`);
await fs.writeFile(VERSION_FILE, newVersion);

console.log(`Font updated from ${version} to ${newVersion}`);
