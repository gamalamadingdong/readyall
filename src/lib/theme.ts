export type ThemePreference = 'light' | 'dark' | 'system';

export const THEME_STORAGE_KEY = 'readyall_theme_preference';
export const SYSTEM_DARK_QUERY = '(prefers-color-scheme: dark)';

export function isThemePreference(value: unknown): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system';
}

// Runs at the start of the document head, before the page can paint.
export const themeInitScript = `
(() => {
  let preference;
  try { preference = localStorage.getItem('${THEME_STORAGE_KEY}'); } catch {}
  const dark = preference === 'dark' ||
    (preference === 'system' && matchMedia('${SYSTEM_DARK_QUERY}').matches);
  const root = document.documentElement;
  root.classList.toggle('dark', dark);
  root.style.colorScheme = dark ? 'dark' : 'light';
})();
`;
