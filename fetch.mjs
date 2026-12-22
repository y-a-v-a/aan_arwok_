// Copy a new release of the font into the site and bump its patch version.
// Usage: npm run fetch -- "/path/to/OnKawara-Regular.otf"
import fs from 'node:fs/promises';

const VERSION_FILE = './font-version';
const FONT_TARGET = './public/fonts/OnKawara-Regular';

const source = process.argv[2];
if (!source) {
  console.error('Usage: npm run fetch -- <path to .otf file>');
  process.exit(1);
}

const version = (await fs.readFile(VERSION_FILE, 'utf8')).trim();
const [major, minor, patch] = version.split('.').map(Number);
const newVersion = `${major}.${minor}.${patch + 1}`;

// The versioned file is used by the site, the other one is a stable url
await fs.copyFile(source, `${FONT_TARGET}-${newVersion}.otf`);
await fs.copyFile(source, `${FONT_TARGET}.otf`);
await fs.writeFile(VERSION_FILE, newVersion);

console.log(`Font updated from ${version} to ${newVersion}`);
