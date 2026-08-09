import {
  ACCENT_COLORS,
  DEFAULT_ACCENT_COLOR,
  DEFAULT_THEME_MODE,
  THEME_ACCENT_STORAGE_KEY,
  THEME_MODE_STORAGE_KEY,
} from './theme-provider';

// Runs synchronously before hydration so the correct theme paints on first frame.
const script = `(function () {
  try {
    var mode = localStorage.getItem(${JSON.stringify(THEME_MODE_STORAGE_KEY)});
    if (mode !== 'light' && mode !== 'dark') {
      mode = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : ${JSON.stringify(DEFAULT_THEME_MODE)};
    }
    var accent = localStorage.getItem(${JSON.stringify(THEME_ACCENT_STORAGE_KEY)});
    if (${JSON.stringify(ACCENT_COLORS)}.indexOf(accent) === -1) {
      accent = ${JSON.stringify(DEFAULT_ACCENT_COLOR)};
    }
    document.documentElement.setAttribute('data-mode', mode);
    document.documentElement.setAttribute('data-accent', accent);
  } catch (e) {}
})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
