import type { LegalSource, Resource, TenantIssue } from '@ratl/shared';
import { useI18n } from '../../i18n/I18nProvider.tsx';
import type { ContentStatus } from '../../i18n/localizeIssue.ts';
import { ContentNotice, DraftNotice } from './Layout.tsx';

export interface IssueDetailPageProps {
  issue: TenantIssue;
  onBack: () => void;
  onStart: () => void;
  /** Whether the issue text is translated; defaults to the English source. */
  contentStatus?: ContentStatus;
}

/** lang attribute for catalog text shown in English inside another language. */
export const contentLang = (status: ContentStatus | undefined) =>
  status === 'english-fallback' ? 'en' : undefined;

export function IssueDetailPage({
  issue,
  onBack,
  onStart,
  contentStatus = 'source',
}: IssueDetailPageProps) {
  const { t } = useI18n();
  const urgent = issue.workflow === 'urgent';
  const guided = issue.workflow === 'guided';
  const lang = contentLang(contentStatus);

  return (
    <article className="detail">
      <button type="button" className="link-button" onClick={onBack}>
        {t.detail.back}
      </button>

      <ContentNotice status={contentStatus} />
      <DraftNotice issue={issue} />

      <header className="detail-header">
        <span className={`badge badge-${issue.jurisdiction}`}>
          {t.jurisdiction[issue.jurisdiction]}
        </span>
        <h1 className="detail-title" lang={lang}>
          {issue.title}
        </h1>
        <p className="detail-summary" lang={lang}>
          {issue.summary}
        </p>
      </header>

      {urgent && (
        <section className="callout callout-urgent">
          <h2>{t.detail.urgentTitle}</h2>
          <p>{t.detail.urgentText}</p>
          <ResourceList resources={issue.escalationResources} />
        </section>
      )}

      {guided && (
        <section className="callout">
          <h2>{t.detail.buildTitle}</h2>
          <p>{t.detail.buildText}</p>
          <button
            type="button"
            className="button button-primary"
            onClick={onStart}
          >
            {t.detail.buildButton}
          </button>
        </section>
      )}

      <div className="detail-columns">
        {issue.eligibility.length > 0 && (
          <section>
            <h2 className="section-title">{t.detail.eligibilityTitle}</h2>
            <ul className="bullets" lang={lang}>
              {issue.eligibility.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </section>
        )}
        {issue.exceptions.length > 0 && (
          <section>
            <h2 className="section-title">{t.detail.exceptionsTitle}</h2>
            <ul className="bullets" lang={lang}>
              {issue.exceptions.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {!guided && (
        <>
          <section>
            <h2 className="section-title">{t.detail.stepsTitle}</h2>
            <ol className="steps" lang={lang}>
              {issue.actionSteps.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}</strong>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </section>
          {issue.evidenceChecklist.length > 0 && (
            <section>
              <h2 className="section-title">{t.detail.evidenceTitle}</h2>
              <ul className="bullets" lang={lang}>
                {issue.evidenceChecklist.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </section>
          )}
          {!urgent && (
            <section>
              <h2 className="section-title">{t.detail.helpTitle}</h2>
              <ResourceList resources={issue.escalationResources} />
            </section>
          )}
        </>
      )}

      <section>
        <h2 className="section-title">{t.detail.lawTitle}</h2>
        <SourceList sources={issue.sources} />
      </section>
    </article>
  );
}

/** Resources and citations are official English-language material. */
export function ResourceList({ resources }: { resources: Resource[] }) {
  return (
    <ul className="resources" lang="en">
      {resources.map((r) => (
        <li key={r.url}>
          <a href={r.url} target="_blank" rel="noreferrer">
            {r.title}
          </a>
          <span>{r.description}</span>
        </li>
      ))}
    </ul>
  );
}

export function SourceList({ sources }: { sources: LegalSource[] }) {
  const { t } = useI18n();
  return (
    <ul className="sources">
      {sources.map((s) => (
        <li key={s.id}>
          <a href={s.url} target="_blank" rel="noreferrer" lang="en">
            {s.citation}
          </a>{' '}
          — <span lang="en">{s.title}</span>{' '}
          <span className="muted">({t.detail.checked(s.checkedOn)})</span>
        </li>
      ))}
    </ul>
  );
}
