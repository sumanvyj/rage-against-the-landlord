import type { Resource, TenantIssue } from '@ratl/shared';
import { JURISDICTION_LABEL } from './categories.ts';

export interface IssueDetailPageProps {
  issue: TenantIssue;
  onBack: () => void;
  onStart: () => void;
}

export function IssueDetailPage({
  issue,
  onBack,
  onStart,
}: IssueDetailPageProps) {
  const urgent = issue.workflow === 'urgent';
  const guided = issue.workflow === 'guided';

  return (
    <article className="detail">
      <button type="button" className="link-button" onClick={onBack}>
        ← All issues
      </button>

      <header className="detail-header">
        <span className={`badge badge-${issue.jurisdiction}`}>
          {JURISDICTION_LABEL[issue.jurisdiction]}
        </span>
        <h1 className="detail-title">{issue.title}</h1>
        <p className="detail-summary">{issue.summary}</p>
      </header>

      {urgent && (
        <section className="callout callout-urgent">
          <h2>Get help now</h2>
          <p>
            This can move fast. Contact qualified legal help today before doing
            anything else.
          </p>
          <ResourceList resources={issue.escalationResources} />
        </section>
      )}

      {guided && (
        <section className="callout">
          <h2>Build your case.</h2>
          <p>
            Answer a few questions and we'll put together your next steps and a
            letter to your landlord.
          </p>
          <button
            type="button"
            className="button button-primary"
            onClick={onStart}
          >
            Build your case
          </button>
        </section>
      )}

      <div className="detail-columns">
        {issue.eligibility.length > 0 && (
          <section>
            <h2 className="section-title">When this may apply</h2>
            <ul className="bullets">
              {issue.eligibility.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </section>
        )}
        {issue.exceptions.length > 0 && (
          <section>
            <h2 className="section-title">Exceptions</h2>
            <ul className="bullets">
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
            <h2 className="section-title">What you can do</h2>
            <ol className="steps">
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
              <h2 className="section-title">Evidence to keep</h2>
              <ul className="bullets">
                {issue.evidenceChecklist.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </section>
          )}
          {!urgent && (
            <section>
              <h2 className="section-title">Where to get help</h2>
              <ResourceList resources={issue.escalationResources} />
            </section>
          )}
        </>
      )}

      <section>
        <h2 className="section-title">The law</h2>
        <ul className="sources">
          {issue.sources.map((s) => (
            <li key={s.id}>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.citation}
              </a>{' '}
              — {s.title} <span className="muted">(checked {s.checkedOn})</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

export function ResourceList({ resources }: { resources: Resource[] }) {
  return (
    <ul className="resources">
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
