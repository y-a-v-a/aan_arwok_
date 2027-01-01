# On Kawara font

The website for the Aan Arwok font: https://aan-arwok.y-a-v-a.org/

I can't recall the first time I had an encounter with an Today series painting from On Kawara, but I do know that since I had seen them, I really liked these simple paintings.

## Development

- `npm install` installs the dependencies
- `npm run build` renders `views` and copies `public` into `dist`
- `npm run fetch` updates the font to the [latest release](https://github.com/y-a-v-a/aan-arwok/releases/latest)

Every page is a stack of window high sections. Their colors are drawn at random from `themes.mjs` at build time, and all of them are sampled from Date Paintings, also the white of the museum wall. The date of the painting on that wall is set in `views/index.pug`.

## Specimens

`public/specimens` has seven specimen posters, each after a series of On Kawara: 2160 × 2700 pixels as png, and half of that as webp for the about page. They are drawn from the outlines of the font by `specimens/draw.mjs`, which needs two packages that the website doesn't:

```
npm i --no-save opentype.js playwright && npx playwright install chromium
node specimens/draw.mjs
```

## License

copyright 2018-2021 Vincent Bruijn <vebruijn@gmail.com> • y-a-v-a.org • Yet Another Visual Artist

CCBYSA
https://creativecommons.org/licenses/by-sa/4.0/
