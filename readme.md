# On Kawara font

The website for the Aan Arwok font: https://aan-arwok.y-a-v-a.org/

I can't recall the first time I had an encounter with an Today series painting from On Kawara, but I do know that since I had seen them, I really liked these simple paintings.

## Development

- `npm install` installs the dependencies
- `npm run build` renders `views` and copies `public` into `dist`
- `npm run fetch -- <path to .otf file>` adds a [font release](https://github.com/y-a-v-a/aan-arwok/releases), using the version in its file name

Every page gets a random color theme from `themes.mjs` at build time.

## License

copyright 2018-2021 Vincent Bruijn <vebruijn@gmail.com> • y-a-v-a.org • Yet Another Visual Artist

CCBYSA
https://creativecommons.org/licenses/by-sa/4.0/
