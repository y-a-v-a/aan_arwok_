// Seven type specimens, each after a series of On Kawara. They zoom out in time: a morning, a walk,
// a meeting, a date, a heartbeat, a life, a million years. Every letter is an outline of the font itself.
// The colors come from Date Paintings, see themes.mjs. Only the years in the last poster fade.
export const W = 1080;
export const H = 1350;

const round = (n) => Math.round(n * 100) / 100;
const rad = (deg) => (deg * Math.PI) / 180;

/** Turns font units into an SVG path: y up becomes y down. */
function draw(commands, x, y, scale) {
  const at = (px, py) => `${round(x + px * scale)} ${round(y - py * scale)}`;
  return commands
    .map(({ type, x1, y1, x2, y2, x: px, y: py }) => {
      if (type === 'C') return `C${at(x1, y1)} ${at(x2, y2)} ${at(px, py)}`;
      if (type === 'Q') return `Q${at(x1, y1)} ${at(px, py)}`;
      return type === 'Z' ? 'Z' : type + at(px, py);
    })
    .join('');
}

export function createPosters(font) {
  /** Sets a line with the kerning of the font, in font units. The ink starts at 0. */
  function set(text, shapes = {}) {
    const glyphs = [...text].map((char) => {
      if (!font.hasChar(char)) throw new Error(`Aan Arwok has no ${char}`);
      return font.charToGlyph(char);
    });
    let pen = 0;
    const letters = glyphs.map((glyph, i) => {
      if (i) pen += font.getKerningValue(glyphs[i - 1], glyph);
      const box = glyph.getBoundingBox();
      const letter = { char: text[i], x: pen, left: pen + box.x1, right: pen + box.x2, empty: !glyph.path.commands.length };
      letter.commands = shapes[i] ?? glyph.path.commands;
      pen += glyph.advanceWidth;
      return letter;
    });
    const ink = letters.filter((letter) => !letter.empty);
    const left = ink[0].left;
    return { letters, left, width: ink.at(-1).right - left };
  }

  /** A line of text with its ink from x to x + w, or in a given size. */
  function line(text, { x = 0, y = 0, w, size, fill = '#fefefe', align = 0, shapes }) {
    const run = set(text, shapes);
    const scale = w ? w / run.width : size / 1000;
    const start = x - run.width * scale * align - run.left * scale;
    const d = run.letters.map((letter) => draw(letter.commands, start + letter.x * scale, y, scale)).join('');
    return { svg: `<path fill="${fill}" d="${d}"/>`, scale, cap: 700 * scale, width: run.width * scale, run, start };
  }

  const plate = (title, text, place) =>
    `<div class="plate" style="${place}"><b>${title}</b><br>${text}<br>aan-arwok.y-a-v-a.org</div>`;
  const page = (bg, svg, html) => ({ bg, html: `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${svg}</svg>${html}` });

  return {
    // The letter I gets up, snoozing nine minutes at a time, and turns into a sunrise.
    'got-up'() {
      const margin = 70;
      const ratio = 107 / 700;
      const length = (W - 2 * margin) / (1 + ratio);
      const thick = length * ratio;
      const px = margin + thick;
      const py = margin + length;
      const snoozes = [
        ['9.48', '#323b3f', '#f3f3f1'],
        ['9.57', '#36456a', '#f4f4f4'],
        ['10.06', '#264b97', '#f4e9e3'],
        ['10.15', '#a60245', '#fbf8fc'],
        ['10.24', '#cd331d', '#e3e3e3'],
        ['10.33', '#fa520e', '#f2f2f1'],
        ['', '#fefefe'],
      ];
      const bars = snoozes.map(([at, bg, fg], i) => {
        const time = at && line(at, { x: length - 26, y: -thick / 2 + 21, size: 60, align: 1, fill: fg }).svg;
        return `<g transform="translate(${px} ${py}) rotate(${-15 * i})"><path fill="${bg}" d="M0 0H${length}V${-thick}H0Z"/>${time}</g>`;
      });
      const got = line('GOT UP AT', { x: margin, w: W - 2 * margin, y: 1080 });
      const time = line('10.42 A.M.', { x: margin, w: W - 2 * margin, y: 1280 });
      return page('#121318', bars.join('') + got.svg + time.svg, plate('I Got Up', 'After the postcards, 1968–1979', 'top:70px;right:70px'));
    },

    // Lines of text are the blocks of a city, tilted like Manhattan. The red line only walks where there is no letter.
    went() {
      const size = 88;
      const street = 31;
      const lines = [
        'I WENT TO THE ZOO TO SEE THE SEALS TO THE AQUARIUM',
        'TO THE HARBOR TO LOOK AT BOATS TO THE END OF THE PIER',
        'AROUND THE BLOCK TO A JAZZ CLUB TO THE NEXT CORNER',
        'TO BUY PAINT TO THE POST OFFICE TO SEE A MOVIE TWICE',
        'FOR A WALK TO THE BANK TO BUY A NEWSPAPER TO LUNCH',
        'UPTOWN TO THE LIBRARY DOWNTOWN BY TAXI TO THE QUAY',
        'TO THE WRONG ADDRESS TO SEND A TELEGRAM BACK HOME',
        'OUT FOR COFFEE TO MEET SOMEONE WHO WAS NOT THERE',
        null,
        'TO THE MUSEUM TO SEE A FRIEND TO THE STATION AGAIN',
        'EAST TO THE RIVER WEST TO THE RIVER AND AROUND IT',
        'TO BUY A MAP TO GET LOST TO ASK THE WAY AND BACK',
        'TO THE POST OFFICE AGAIN TO THE PARK TO SIT DOWN',
        'NOWHERE IN PARTICULAR TO THE STUDIO TO PAINT TODAY',
        'HOME TO SLEEP OUT AGAIN TO THE CORNER AND BACK UP',
        'TO THE AIRPORT TO PICK UP NOBODY TO THE EXIT AND IN',
        'TO THE OTHER SIDE OF THE STREET TO SEE THIS SIDE',
      ];
      const shifts = [0, -60, -140, -30, -110, -70, -95, -20, 0, -130, -50, -100, 0, -80, -40, -120, -10];
      const title = line('I WENT', { x: -535, w: 1005 });
      let y = -title.cap / 2 - 8 * (size * 0.7 + street);
      const rows = lines.map((text, i) => {
        const cap = text ? size * 0.7 : title.cap;
        const set = text
          ? line(text, { x: -880 + shifts[i], y: y + cap, size, fill: '#1e2222' })
          : line('I WENT', { x: -535, w: 1005, y: y + cap, fill: '#1e2222' });
        const row = { ...set, top: y, bottom: y + cap };
        y += cap + street;
        return row;
      });
      return page('#e7e9e6', `<g transform="translate(540 675) rotate(-29)"><g id="letters">${rows.map((row) => row.svg).join('')}</g>${walk(rows)}</g>`,
        plate('I Went', 'After the maps, 1968–1979', 'bottom:50px;left:50px'));
    },

    // Four names that meet in the same row.
    met() {
      const names = [['KEIKO', 146], ['SAMUEL', 440], ['GWEN', 684], ['RUTH', 934]];
      const size = 258;
      const row = 212;
      const svg = names.flatMap(([name, x]) =>
        [...name].map((letter, r) =>
          line(letter, { x, y: 62 + size * 0.7 + row * r, size, align: 0.5, fill: r === 2 ? '#fbf8fc' : '#121318' }).svg
        )
      );
      return page('#b72362', svg.join(''), plate('I Met', 'After the lists of names, 1968–1979', 'bottom:54px;right:60px'));
    },

    // A year of Date Paintings that can't exist yet, in the languages he would have needed. Every accent of the font has a month.
    today() {
      const gap = 26;
      const hang = [
        [190, ['JAN.4,2066', '#373737', '#f2f2f2'], ['14 FÉVR. 2066', '#cb320f', '#e2dbd9'], ['21.MÄRZ 2066', '#264b97', '#f4e9e3'], ['23 ABR. 2066', '#1b1807', '#f3f3f2']],
        [236, ['2066.MÁJ.1', '#476976', '#f5eee5'], ['2 GIU. 2066', '#121318', '#fdfdfd'], ['7 JULI 2066', '#fa520e', '#f2f2f1']],
        [354, ['6 AŬG. 2066', '#a60245', '#fbf8fc']],
        [236, ['15 AOÛT 2066', '#063da7', '#f3f3f1'], ['7 SET. 2066', '#3f4625', '#e8e7e4']],
        [176, ['3 OKT. 2066', '#36456a', '#f4f4f4'], ['11 NOV. 2066', '#9e111b', '#f0eae6'], ['24 DES. 2066', '#242424', '#e9e9e7']],
      ];
      let y = gap;
      const canvases = hang.flatMap(([h, ...row], r) => {
        const label = r === hang.length - 1 ? 330 + gap : 0;
        const w = (W - label - gap * (row.length + 1)) / row.length;
        const top = y;
        y += h + gap;
        return row.map(([date, bg, fg], i) => {
          const text = line(date, { x: w / 2, y: 0, w: w * 0.82, align: 0.5, fill: fg });
          const d = text.svg.replace('<path', `<path transform="translate(0 ${round((h + text.cap) / 2)})"`);
          return `<div class="canvas" style="--bg:${bg};--unit:${round(w / 100)}px;left:${round(gap + i * (w + gap))}px;top:${top}px;width:${round(w)}px;height:${h}px"><svg width="${round(w)}" height="${h}">${d}</svg></div>`;
        });
      });
      return page('#e9e9e7', '', canvases.join('') + plate('Hyper Today Series', 'Twelve months, twelve<br>languages, two Augusts', 'bottom:36px;right:26px;width:282px'));
    },

    // The sentence is its own cardiogram: the first A is the small wave, the second A and the V are the heartbeat.
    alive() {
      const still = line('I AM STILL ALIVE', { x: 50, w: 980 });
      const baseline = 742;
      const reach = (y) => (baseline - y) / still.scale;
      const shapes = { 2: tallA(reach(520)), 11: tallA(reach(50)), 14: deepV(-reach(1300)) };
      const beat = line('I AM STILL ALIVE', { x: 50, w: 980, y: baseline, shapes, fill: '#f3f3f1' });
      return page('#063da7', beat.svg, plate('I Am Still Alive', 'After the telegrams, from 1970', 'bottom:50px;left:50px'));
    },

    // One period for every day he lived, 4,253 weeks exactly. A row is 24 weeks. draw.mjs places them,
    // because it takes a browser to see which ones are inside the letters.
    days() {
      const columns = 24 * 7;
      const lines = ['29,', '771', 'DAYS'].map((text, i) => line(text, { x: 60, y: 376 + i * 350, size: 443 }).svg);
      return {
        bg: '#1b1807',
        html: plate('29,771 Days', 'One period for every day he lived', 'bottom:56px;left:40px'),
        dots: {
          count: 29771,
          columns,
          pitch: 1000 / columns,
          x: 40,
          y: 44,
          letters: lines.map((svg) => svg.match(/ d="([^"]*)"/)[1]).join(''),
          period: draw(font.charToGlyph('.').path.commands, -0.675, 0.5, 1 / 143), // one unit wide, around 0,0
          on: '#fa520e',
          off: '#f3f3f2',
        },
      };
    },

    // Every line is ten times closer.
    million() {
      const years = ['9 BC', '99 BC', '999 BC', '9,999 BC', '99,999 BC', '999,999 BC'];
      const colors = ['#ffffff', '#fbe6df', '#f7cfc2', '#f3b9a7', '#efa48e', '#eb917a'];
      let y = 1298;
      let size = (976 / set('9 BC').width) * 1000;
      const svg = years.map((year, i) => {
        const text = line(year, { x: 52, y, size, fill: colors[i] });
        y -= text.cap + size * 0.1;
        size *= 0.7;
        return text.svg;
      });
      return page('#cb320f', svg.join(''), plate('One Million Years', 'After the book, which starts in 998,031 BC', 'top:52px;right:52px'));
    },
  };
}

/** An A with its feet and bar in place and its top at any height. */
function tallA(top) {
  const left = (y) => 18 + (214 / top) * y;
  const right = (y) => 548 - (186 / top) * y;
  const M = (x, y) => ({ type: 'M', x, y });
  const L = (x, y) => ({ type: 'L', x, y });
  const Z = { type: 'Z' };
  const peak = 0.79 * top;
  return [
    M(18, 0), L(133, 0), L(left(158) + 107, 158), L(right(158) - 111, 158), L(437, 0), L(548, 0), L(362, top), L(232, top), Z,
    M(left(276) + 108, 276), L(left(peak) + 108, peak), L(right(276) - 107, 276), Z,
  ];
}

/** A V with its top in place and its point below the line. */
function deepV(depth) {
  const P = (type, x, y) => ({ type, x, y });
  return [
    P('M', 132, 700), P('L', 18, 700), P('L', 282, -depth), P('L', 373, -depth), P('L', 658, 700), P('L', 536, 700),
    P('L', 331, 700 - 0.74 * (700 + depth)), { type: 'Z' },
  ];
}

/** The red line: along the streets between the lines, and through a line only at a space. It starts and ends at home. */
function walk(rows) {
  const street = (i) => (rows[i - 1].bottom + rows[i].top) / 2;
  const space = (row, x) => {
    const { run, start, scale } = rows[row];
    const all = run.letters;
    const middles = all.flatMap((letter, i) => (letter.empty ? [start + ((all[i - 1].right + all[i + 1].left) / 2) * scale] : []));
    return middles.reduce((a, b) => (Math.abs(b - x) < Math.abs(a - x) ? b : a));
  };
  // Through these lines, each at the space nearest to this x. Line 8 is the title, and home is in the street below it.
  const plan = [
    [8, -400], [7, -100], [6, 120], [5, -100], [4, 60],
    [4, 330], [5, 480], [6, 300], [7, 420], [8, 500],
    [9, 380], [10, 230], [11, 380], [11, -150], [10, -420], [9, 0],
  ];
  const home = [-345, street(9)];
  const points = [home];
  let now = 9;
  for (const [row, x] of plan) {
    if (row !== now && row !== now - 1) throw new Error(`Line ${row} is not next to street ${now}`);
    // the last crossing is to the right of the title, where there is nothing to cross
    const before = points.at(-1)[0];
    const middle = x === 500 ? x : space(row, x);
    const through = Math.abs(middle - before) < 14 ? before : middle;
    const next = now === row ? row + 1 : row;
    points.push([through, street(now)], [through, street(next)]);
    now = next;
  }
  const d = points.map(([x, y], i) => `${i ? 'L' : 'M'}${round(x)} ${round(y)}`).join('');
  return `<path id="walk" d="${d}Z" fill="none" stroke="#f92203" stroke-width="10" stroke-linejoin="round"/><circle cx="${round(home[0])}" cy="${round(home[1])}" r="15" fill="#f92203"/>`;
}
