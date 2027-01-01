// Give the browser bars the color of the section on screen.
// Safari takes it from the body since version 26, other browsers from theme-color.
const themeColor = document.querySelector('meta[name=theme-color]');

const observer = new IntersectionObserver(
  (entries) => {
    const room = entries.findLast((entry) => entry.isIntersecting)?.target;
    if (room) {
      const color = getComputedStyle(room).backgroundColor;
      document.body.style.backgroundColor = color;
      themeColor.content = color;
    }
  },
  // a line at a fifth of the window: the last section always reaches it
  { rootMargin: '-20% 0px -80%' }
);

document.querySelectorAll('.room').forEach((room) => observer.observe(room));
