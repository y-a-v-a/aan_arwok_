// Date painting color variants
const themes = [
  { fg: '#eeeff2', bg: '#19427e' },
  { fg: '#fefefe', bg: '#383838' },
  { fg: '#f4f4f4', bg: '#36456a' },
  { fg: '#e2e2e2', bg: '#cd3838' },
  { fg: '#e2e3e4', bg: '#323b3f' },
  { fg: '#e3e3e3', bg: '#cd331d' },
  { fg: '#f3f3f1', bg: '#063da7' },
  { fg: '#f4f4f4', bg: '#364569' },
  { fg: '#f2f2f1', bg: '#fa520e' },
  { fg: '#f2f2f2', bg: '#373737' },
  { fg: '#e6e4f7', bg: '#bb3615' },
  { fg: '#e2dbd9', bg: '#cb320f' },
  { fg: '#f2f2f2', bg: '#484848' },
  { fg: '#e9e9e7', bg: '#242424' },
  { fg: '#f4e9e3', bg: '#264b97' },
  { fg: '#e7e9e6', bg: '#1e2222' },
  { fg: '#f5eee5', bg: '#476976' },
  { fg: '#f3f3f2', bg: '#1b1807' },
  { fg: '#ffffff', bg: '#e24825' },
  { fg: '#fdfdfd', bg: '#121318' },
  { fg: '#fbf8fc', bg: '#a60245' },
  { fg: '#ffffff', bg: '#b72362' },
  { fg: '#f5f5f5', bg: '#f92203' },
  { fg: '#f0eae6', bg: '#9e111b' },
  { fg: '#f1ebea', bg: '#2a5e86' },
  { fg: '#e8e7e4', bg: '#3f4625' },
];

// WCAG AA for body text
const READABLE = 4.5;

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

function luminance(hex) {
  const [r, g, b] = channels(hex)
    .map((value) => value / 255)
    .map((value) => (value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// The lettering is always lighter than the ground
const contrast = ({ fg, bg }) => (luminance(fg) + 0.05) / (luminance(bg) + 0.05);

function distance(a, b) {
  const other = channels(b.bg);
  return Math.hypot(...channels(a.bg).map((value, i) => value - other[i]));
}

const pick = (list) => list[Math.floor(Math.random() * list.length)];

// A theme that is new to the page and stands out from its neighbor
function pickNext(candidates, chosen) {
  const neighbor = chosen.at(-1);
  const unused = candidates.filter((theme) => chosen.every((other) => distance(theme, other) > 45));
  const contrasting = unused.filter((theme) => distance(theme, neighbor) > 110);
  if (contrasting.length) {
    return pick(contrasting);
  }
  return unused.reduce((a, b) => (distance(b, neighbor) > distance(a, neighbor) ? b : a));
}

/**
 * All colors of one page:
 * - entrance: the date painting that fills the first window, in any color
 * - rooms: the sections after it, only in colors that keep small text readable
 * - wall: the white of the lettering as a museum wall, with the ground as text color
 * - painting: the painting on that wall, in any color
 */
export default function getPalette(roomCount = 5) {
  const entrance = pick(themes);
  const readable = themes.filter((theme) => contrast(theme) >= READABLE);
  const chosen = [entrance];
  while (chosen.length <= roomCount) {
    chosen.push(pickNext(readable, chosen));
  }

  const darkest = pick(themes.filter((theme) => contrast(theme) > 12));

  return {
    entrance,
    rooms: chosen.slice(1),
    wall: { fg: darkest.bg, bg: darkest.fg },
    painting: pickNext(themes, [entrance]),
  };
}
