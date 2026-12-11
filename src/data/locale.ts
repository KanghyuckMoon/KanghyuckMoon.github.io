export const languages = {
  ko: { label: '한국어', tag: 'ko' },
  en: { label: 'English', tag: 'en' },
  ja: { label: '日本語', tag: 'ja' },
  zh: { label: '简体中文', tag: 'zh-Hans' },
} as const;

export type Locale = keyof typeof languages;
export const otherLocales = ['en', 'ja', 'zh'] as const;

export function localeFor(path: string): Locale {
  const prefix = path.split('/')[1];
  return otherLocales.find(locale => locale === prefix) ?? 'ko';
}

export function pagePath(path: string, locale: Locale) {
  const current = localeFor(path);
  const base = current === 'ko' ? path : path.slice(current.length + 1) || '/';
  return locale === 'ko' ? base : '/' + locale + base;
}

export function strings(locale: Locale) {
  return (ko: string, en: string, ja: string, zh: string) => ({ ko, en, ja, zh })[locale];
}
