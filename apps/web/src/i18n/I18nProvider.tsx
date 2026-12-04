import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { LOCALES, type Locale } from '@ratl/shared';
import { en, type Messages } from './messages/en.ts';
import { es } from './messages/es.ts';
import { fil } from './messages/fil.ts';
import { vi } from './messages/vi.ts';
import { zhHant } from './messages/zh-Hant.ts';

export const MESSAGES: Record<Locale, Messages> = {
  en,
  'zh-Hant': zhHant,
  es,
  fil,
  vi,
};

/** Each language's name in that language, for the switcher. */
export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  'zh-Hant': '中文',
  es: 'Español',
  fil: 'Filipino',
  vi: 'Tiếng Việt',
};

// The language choice. Tenant answers are kept separately: see useSaved.
const STORAGE_KEY = 'ratl.locale';

const isLocale = (value: unknown): value is Locale =>
  typeof value === 'string' && (LOCALES as readonly string[]).includes(value);

/** Picks a saved choice, else the first browser language we support. */
export function detectLocale(
  saved: string | null,
  browserLanguages: readonly string[],
): Locale {
  if (isLocale(saved)) return saved;
  for (const tag of browserLanguages) {
    const lang = tag.toLowerCase();
    // SF publishes Chinese in Traditional characters for all Chinese speakers.
    if (lang.startsWith('zh')) return 'zh-Hant';
    if (lang.startsWith('es')) return 'es';
    if (lang.startsWith('fil') || lang.startsWith('tl')) return 'fil';
    if (lang.startsWith('vi')) return 'vi';
    if (lang.startsWith('en')) return 'en';
  }
  return 'en';
}

interface I18n {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Messages;
}

const I18nContext = createContext<I18n>({
  locale: 'en',
  setLocale: () => {},
  t: en,
});

export const useI18n = () => useContext(I18nContext);

function readSaved(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function I18nProvider({
  children,
  initialLocale,
}: {
  children: ReactNode;
  initialLocale?: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(
    () => initialLocale ?? detectLocale(readSaved(), navigator.languages),
  );

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode); the choice just won't stick.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = MESSAGES[locale].meta.documentTitle;
  }, [locale]);

  const value = useMemo(
    () => ({ locale, setLocale, t: MESSAGES[locale] }),
    [locale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
