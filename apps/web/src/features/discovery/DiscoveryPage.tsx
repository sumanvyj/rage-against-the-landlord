import { useMemo, useState, type ReactNode } from 'react';
import type { Category, TenantIssue } from '@ratl/shared';
import {
  CATEGORIES,
  CATEGORY_INFO,
  JURISDICTION_LABEL,
  searchIssues,
} from './categories.ts';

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

  const featured = issues.filter((i) => i.workflow === 'guided').slice(0, 3);
  const filtering = query.trim() !== '' || category !== null;

  return (
    <div className="discovery">
      <section className="hero">
        <h1 className="hero-title">
          Know your rights.
          <br />
          <span className="accent">Make them count.</span>
        </h1>
        <p className="hero-tagline">Your landlord has lawyers. You have us.</p>
        {start}
        <label className="search">
          <span className={start ? 'help' : 'search-label'}>
            {start ? 'Or search all issues' : "What's your landlord doing?"}
          </span>
          <input
            type="search"
            value={query}
            placeholder="e.g. kept my deposit, took away parking"
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </section>

      <section aria-label="Categories" className="categories">
        {CATEGORIES.filter((c) => counts.has(c)).map((c) => (
          <button
            key={c}
            type="button"
            className="category-card"
            aria-pressed={category === c}
            onClick={() => setCategory(category === c ? null : c)}
          >
            <span className="category-icon" aria-hidden="true">
              {CATEGORY_INFO[c].icon}
            </span>
            <span className="category-label">{CATEGORY_INFO[c].label}</span>
            <span className="category-count">
              {counts.get(c)} {counts.get(c) === 1 ? 'issue' : 'issues'}
            </span>
          </button>
        ))}
      </section>

      {!filtering && featured.length > 0 && (
        <section className="featured">
          <h2 className="section-title">Rights you might not know you have</h2>
          <IssueList issues={featured} onSelectIssue={onSelectIssue} />
        </section>
      )}

      <section className="results">
        <h2 className="section-title">
          {filtering ? `${results.length} matching issues` : 'All issues'}
        </h2>
        {results.length === 0 ? (
          <div className="empty">
            <p>Nothing matches that yet.</p>
            <button
              type="button"
              className="button"
              onClick={() => {
                setQuery('');
                setCategory(null);
              }}
            >
              Clear search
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
                {JURISDICTION_LABEL[issue.jurisdiction]}
              </span>
              {issue.workflow === 'urgent' && (
                <span className="badge badge-urgent">Urgent</span>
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
