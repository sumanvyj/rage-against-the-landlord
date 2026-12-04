import { useRef, useState, type ReactNode } from 'react';
import type { ActionPlan, Applicability, TenantIssue } from '@ratl/shared';
import { disclaimerText, latestCheckedOn } from '../../lib/disclaimer.ts';
import { ResourceList } from '../discovery/IssueDetailPage.tsx';
import { copyText } from './copy.ts';
import './resolution.css';

export interface ActionPlanPageProps {
  issue: TenantIssue;
  plan: ActionPlan;
  onBack: () => void;
  onRestart: () => void;
  timeline?: ReactNode;
}

const APPLICABILITY: Record<Applicability, { label: string; tone: string }> = {
  'potentially-applicable': {
    label: 'This protection may apply to you',
    tone: 'positive',
  },
  'exception-identified': {
    label: 'An exception may apply',
    tone: 'caution',
  },
  'needs-more-information': {
    label: 'We need more information',
    tone: 'neutral',
  },
  'seek-legal-help': {
    label: 'Get legal help now',
    tone: 'urgent',
  },
};

type CopyStatus = 'idle' | 'copied' | 'failed';

export function ActionPlanPage({
  issue,
  plan,
  onBack,
  onRestart,
  timeline,
}: ActionPlanPageProps) {
  const [letter, setLetter] = useState(plan.letter ?? '');
  const [checked, setChecked] = useState<Set<string>>(() => new Set());
  const [letterStatus, setLetterStatus] = useState<CopyStatus>('idle');
  const [planStatus, setPlanStatus] = useState<CopyStatus>('idle');
  const letterRef = useRef<HTMLTextAreaElement>(null);
  const status = APPLICABILITY[plan.applicability];

  const copyLetter = async () => {
    const ok = await copyText(letter);
    setLetterStatus(ok ? 'copied' : 'failed');
    if (!ok) letterRef.current?.select();
  };

  const copyPlan = async () => {
    const ok = await copyText(planAsText(issue, plan, letter));
    setPlanStatus(ok ? 'copied' : 'failed');
  };

  const toggle = (item: string) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(item)) next.delete(item);
      else next.add(item);
      return next;
    });

  return (
    <article className="plan">
      <button type="button" className="link-button" onClick={onBack}>
        ← Edit answers
      </button>
      <h1 className="page-title">Your action plan</h1>
      <p className="lede">{issue.title}</p>

      {timeline}

      <section className={`status status-${status.tone}`}>
        <h2>{status.label}</h2>
        <ul>
          {plan.explanation.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </section>

      {plan.steps.length > 0 && (
        <section>
          <h2 className="section-title">Next steps</h2>
          <ol className="steps">
            {plan.steps.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {plan.evidenceChecklist.length > 0 && (
        <section>
          <h2 className="section-title">Evidence to collect</h2>
          <ul className="checklist">
            {plan.evidenceChecklist.map((item) => (
              <li key={item}>
                <label>
                  <input
                    type="checkbox"
                    checked={checked.has(item)}
                    onChange={() => toggle(item)}
                  />
                  {item}
                </label>
              </li>
            ))}
          </ul>
        </section>
      )}

      {plan.letter !== undefined && (
        <section className="letter">
          <h2 className="section-title">Your letter</h2>
          <p className="disclaimer">
            {disclaimerText(latestCheckedOn(plan.sources))}
          </p>
          <p className="help">
            Edit anything in [brackets] before sending. Your changes aren't
            saved.
          </p>
          <label htmlFor="letter" className="visually-hidden">
            Letter to your landlord
          </label>
          <textarea
            id="letter"
            ref={letterRef}
            value={letter}
            rows={14}
            onChange={(e) => {
              setLetter(e.target.value);
              setLetterStatus('idle');
            }}
          />
          <div className="actions">
            <button
              type="button"
              className="button button-primary"
              onClick={copyLetter}
            >
              Copy letter
            </button>
            <span className="copy-status" role="status">
              {letterStatus === 'copied' && 'Copied.'}
              {letterStatus === 'failed' &&
                'Couldn’t copy automatically. The letter is selected: press Ctrl+C (Cmd+C on Mac).'}
            </span>
          </div>
        </section>
      )}

      <section>
        <h2 className="section-title">Where to get help</h2>
        <ResourceList resources={plan.escalationResources} />
      </section>

      <section>
        <h2 className="section-title">The law</h2>
        <ul className="sources">
          {plan.sources.map((s) => (
            <li key={s.id}>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.citation}
              </a>{' '}
              — {s.title} <span className="muted">(checked {s.checkedOn})</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="actions">
        <button type="button" className="button" onClick={copyPlan}>
          Copy action plan
        </button>
        <button type="button" className="button" onClick={onBack}>
          Edit answers
        </button>
        <button type="button" className="button" onClick={onRestart}>
          Start over
        </button>
        <span className="copy-status" role="status">
          {planStatus === 'copied' && 'Action plan copied.'}
          {planStatus === 'failed' &&
            'Couldn’t copy automatically. Select the text on this page and copy it.'}
        </span>
      </div>
    </article>
  );
}

export function planAsText(
  issue: TenantIssue,
  plan: ActionPlan,
  letter: string,
): string {
  const lines = [
    `ACTION PLAN: ${issue.title}`,
    '',
    APPLICABILITY[plan.applicability].label,
    ...plan.explanation.map((e) => `- ${e}`),
    '',
    'NEXT STEPS',
    ...plan.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.description}`),
    '',
    'EVIDENCE TO COLLECT',
    ...plan.evidenceChecklist.map((e) => `- ${e}`),
    '',
    'WHERE TO GET HELP',
    ...plan.escalationResources.map((r) => `- ${r.title}: ${r.url}`),
    '',
    'SOURCES',
    ...plan.sources.map((s) => `- ${s.citation}: ${s.url}`),
  ];
  if (plan.letter !== undefined) lines.push('', 'LETTER', letter);
  lines.push('', disclaimerText(latestCheckedOn(plan.sources)));
  return lines.join('\n');
}
