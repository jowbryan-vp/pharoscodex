export type ThemePreference = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'pharos-theme'

export function resolveTheme({
  preference,
  systemTheme,
  hour,
}: {
  preference: ThemePreference
  systemTheme: ResolvedTheme | null
  hour: number
}): ResolvedTheme {
  if (preference !== 'system') return preference
  if (systemTheme) return systemTheme
  return hour >= 6 && hour < 18 ? 'light' : 'dark'
}

export function isThemePreference(value: string | null): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system'
}

export function themeToBrandMode(theme: ResolvedTheme): 'day' | 'night' {
  return theme === 'light' ? 'day' : 'night'
}

export const themeInitializationScript = `(() => {
  const key = '${THEME_STORAGE_KEY}';
  const stored = localStorage.getItem(key);
  const preference = stored === 'light' || stored === 'dark' || stored === 'system' ? stored : 'system';
  const media = window.matchMedia?.('(prefers-color-scheme: dark)');
  const systemTheme = media ? (media.matches ? 'dark' : 'light') : null;
  const hour = new Date().getHours();
  const theme = preference === 'system' ? (systemTheme ?? (hour >= 6 && hour < 18 ? 'light' : 'dark')) : preference;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  const introKey = 'pharos-brand-intro-seen';
  if (sessionStorage.getItem(introKey)) {
    document.documentElement.dataset.brandIntro = 'seen';
  } else {
    sessionStorage.setItem(introKey, 'true');
    document.documentElement.dataset.brandIntro = 'play';
    window.setTimeout(() => { document.documentElement.dataset.brandIntro = 'seen'; }, 900);
  }
})();`
