// undefined is the visitor's own locale
const locales = [undefined, 'de-DE', 'nl-NL', 'en-US', 'fr-FR', 'es-ES', 'en-GB'];
const locale = locales[Math.floor(Math.random() * locales.length)];

const today = new Date().toLocaleDateString(locale, {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
});

const heading = document.getElementById('today-series');
heading.textContent = today.replace(/\s/g, '');
heading.lang = locale ?? navigator.language;
