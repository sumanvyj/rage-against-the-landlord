import { useMemo, useState, type ReactNode } from 'react';
import type { Category, TenantIssue } from '@ratl/shared';
import { useI18n } from '../../i18n/I18nProvider.tsx';
import { isVerified } from '../../lib/catalog.ts';
import { CATEGORIES, CATEGORY_ICONS, searchIssues } from './categories.ts';

export interface DiscoveryPageProps {
  issues: TenantIssue[];
  onSelectIssue: (id: string) => void;
  /** The main way in, above the search box. */
  start?: ReactNode;
}

export function DiscoveryPage({
  issues,
  onSelectIssue,
  start,
}: DiscoveryPageProps) {
  const { t } = useI18n();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | null>(null);

  const counts = useMemo(() => {
    const map = new Map<Category, number>();
    for (const issue of issues)
      map.set(issue.category, (map.get(issue.category) ?? 0) + 1);
    return map;
  }, [issues]);

  const results = useMemo(
    () =>
      searchIssues(issues, query).filter(
        (i) => category === null || i.category === category,
      ),
    [issues, query, category],
  );

  // Until the catalog can mark lesser-known rights, feature the first few
  // guided issues, and only when that's a subset (otherwise it would just
  // repeat "All issues").
  const featured = issues.filter((i) => i.workflow === 'guided').slice(0, 3);
  const showFeatured = featured.length > 0 && featured.length < issues.length;
  const filtering = query.trim() !== '' || category !== null;

  const hero = (
    <>
      <h1 className="hero-title">
        {t.discovery.heroLine1}
        <br />
        <span className="accent">{t.discovery.heroLine2}</span>
      </h1>
      <p className="hero-tagline">{t.discovery.tagline}</p>
    </>
  );

  if (issues.length === 0) {
    return (
      <div className="discovery">
        <section className="hero">{hero}</section>
        <section className="callout">
          <h2>{t.discovery.comingSoonTitle}</h2>
          <p>{t.discovery.comingSoon}</p>
        </section>
      </div>
    );
  }

  return (
    <div className="discovery">
      <section className="hero">
        {hero}
        {start}
        <label className="search">
          <span className={start ? 'help' : 'search-label'}>
            {start ? 'Or search all issues' : t.discovery.searchLabel}
          </span>
          <input
            type="search"
            value={query}
            placeholder={t.discovery.searchPlaceholder}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </section>

      <section aria-label={t.discovery.categoriesLabel} className="categories">
        {CATEGORIES.filter((c) => counts.has(c)).map((c) => (
          <button
            key={c}
            type="button"
            className="category-card"
            aria-pressed={category === c}
            onClick={() => setCategory(category === c ? null : c)}
          >
            <span className="category-icon" aria-hidden="true">
              {CATEGORY_ICONS[c]}
            </span>
            <span className="category-label">{t.categories[c]}</span>
            <span className="category-count">
              {t.discovery.issueCount(counts.get(c) ?? 0)}
            </span>
          </button>
        ))}
      </section>

      {!filtering && showFeatured && (
        <section className="featured">
          <h2 className="section-title">{t.discovery.featuredTitle}</h2>
          <IssueList issues={featured} onSelectIssue={onSelectIssue} />
        </section>
      )}

      <section className="results">
        <h2 className="section-title">
          {filtering
            ? t.discovery.matchingTitle(results.length)
            : t.discovery.allTitle}
        </h2>
        {results.length === 0 ? (
          <div className="empty">
            <p>{t.discovery.empty}</p>
            <button
              type="button"
              className="button"
              onClick={() => {
                setQuery('');
                setCategory(null);
              }}
            >
              {t.discovery.clearSearch}
            </button>
          </div>
        ) : (
          <IssueList issues={results} onSelectIssue={onSelectIssue} />
        )}
      </section>
    </div>
  );
}

function IssueList({
  issues,
  onSelectIssue,
}: {
  issues: TenantIssue[];
  onSelectIssue: (id: string) => void;
}) {
  const { t } = useI18n();
  return (
    <ul className="issue-list">
      {issues.map((issue) => (
        <li key={issue.id}>
          <button
            type="button"
            className="issue-card"
            onClick={() => onSelectIssue(issue.id)}
          >
            <span className="issue-meta">
              <span className={`badge badge-${issue.jurisdiction}`}>
                {t.jurisdiction[issue.jurisdiction]}
              </span>
              {!isVerified(issue) && (
                <span className="badge badge-draft">
                  {t.discovery.draftBadge}
                </span>
              )}
              {issue.workflow === 'urgent' && (
                <span className="badge badge-urgent">
                  {t.discovery.urgentBadge}
                </span>
              )}
            </span>
            <span className="issue-title">{issue.title}</span>
            <span className="issue-desc">{issue.shortDescription}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
