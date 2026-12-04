import type { ReactNode } from 'react';
import { LOCALES, type Locale, type TenantIssue } from '@ratl/shared';
import { isVerified } from '../../lib/catalog.ts';
import { LOCALE_NAMES, useI18n } from '../../i18n/I18nProvider.tsx';
import { disclaimerText, METHODOLOGY_URL } from '../../lib/disclaimer.ts';
import './discovery.css';

export interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { t, locale, setLocale } = useI18n();
  return (
    <div className="site">
      <header className="site-header">
        <div className="site-header-inner">
          <a className="brand" href="#/">
            <span className="brand-name" lang="en">
              Rage Against the Landlord
            </span>
            <span className="brand-tag">{t.layout.brandTag}</span>
          </a>
          <label className="language">
            <span className="visually-hidden">{t.language.label}</span>
            <span aria-hidden="true" className="language-icon">
              文A
            </span>
            <select
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
            >
              {LOCALES.map((l) => (
                <option key={l} value={l} lang={l}>
                  {LOCALE_NAMES[l]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>
      <main className="site-main">{children}</main>
      <footer className="site-footer">
        <p>{disclaimerText(t)}</p>
        <p>
          <a href={METHODOLOGY_URL} target="_blank" rel="noreferrer">
            {t.layout.methodologyLink}
          </a>
        </p>
      </footer>
    </div>
  );
}

/** Notice shown above legal content that isn't in the reader's language. */
export function ContentNotice({
  status,
}: {
  status: 'source' | 'translated' | 'unreviewed' | 'english-fallback';
}) {
  const { t } = useI18n();
  if (status === 'english-fallback')
    return <p className="notice">{t.content.englishOnly}</p>;
  if (status === 'unreviewed')
    return <p className="notice notice-warning">{t.content.unreviewed}</p>;
  return null;
}

/** Shown on draft issues (sources not yet human-verified; development only). */
export function DraftNotice({ issue }: { issue: TenantIssue }) {
  const { t } = useI18n();
  if (isVerified(issue)) return null;
  return <p className="notice notice-warning">{t.content.draft}</p>;
}
