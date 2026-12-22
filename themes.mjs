// Foreground and background colors sampled from On Kawara's date paintings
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

export default function getRandomTheme() {
  return themes[Math.floor(Math.random() * themes.length)];
}
