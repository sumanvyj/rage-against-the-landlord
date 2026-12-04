import { useEffect, useState, type FormEvent } from 'react';
import {
  UNSURE,
  type Answer,
  type Answers,
  type Question,
  type TenantIssue,
} from '@ratl/shared';
import { findAnswers } from '../reader/findAnswers.ts';
import { formatAnswer } from '../reader/format.ts';
import { PhotoReader } from '../reader/PhotoReader.tsx';
import './resolution.css';

export interface IntakePageProps {
  issue: TenantIssue;
  initialAnswers: Answers;
  /** Question ids already answered by the tenant's letter. */
  initialFromLetter?: string[];
  onBack: () => void;
  /** Called as the tenant types, so a refresh loses nothing. */
  onChange?: (answers: Answers, fromLetter: string[]) => void;
  onSubmit: (answers: Answers) => void;
}

export function IntakePage({
  issue,
  initialAnswers,
  initialFromLetter = [],
  onBack,
  onChange,
  onSubmit,
}: IntakePageProps) {
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [fromLetter, setFromLetter] = useState(initialFromLetter);
  const [showErrors, setShowErrors] = useState(false);

  useEffect(() => {
    onChange?.(answers, fromLetter);
    // Only the tenant's own changes matter, not a new callback.
  }, [answers, fromLetter]);

  const setAnswer = (id: string, value: Answer | undefined) =>
    setAnswers((prev) => {
      const next = { ...prev };
      if (value === undefined) delete next[id];
      else next[id] = value;
      return next;
    });

  const missing = issue.questions.filter(
    (q) => q.required && answers[q.id] === undefined,
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (missing.length > 0) {
      setShowErrors(true);
      document.getElementById(fieldId(missing[0]!))?.focus();
      return;
    }
    onSubmit(answers);
  };

  const letterQuestions = issue.questions.filter((q) =>
    fromLetter.includes(q.id),
  );
  const otherQuestions = issue.questions.filter(
    (q) => !fromLetter.includes(q.id),
  );
  const renderField = (q: Question) => (
    <Field
      key={q.id}
      question={q}
      value={answers[q.id]}
      onChange={(v) => setAnswer(q.id, v)}
      error={showErrors && !!q.required && answers[q.id] === undefined}
    />
  );

  return (
    <form className="intake" onSubmit={handleSubmit} noValidate>
      <button type="button" className="link-button" onClick={onBack}>
        ← Back to the issue
      </button>
      <h1 className="page-title">Build your case.</h1>
      <p className="lede">{issue.title}</p>
      <p className="notice">
        Your answers stay on this device and are never sent anywhere. You can
        delete them at the bottom of this page.
      </p>

      {letterQuestions.length === 0 ? (
        <PhotoReader
          title="Got a letter from your landlord?"
          onText={(text) => {
            const found = findAnswers(text, issue.questions);
            if (found.length === 0)
              return "We didn't find any answers in that photo. Fill them in below.";
            setAnswers((prev) => ({
              ...Object.fromEntries(found.map((f) => [f.questionId, f.value])),
              ...prev,
            }));
            setFromLetter(found.map((f) => f.questionId));
            return undefined;
          }}
        />
      ) : (
        <section className="reader">
          <h2>From your letter. Is this right?</h2>
          <ul>
            {letterQuestions.map((q) => {
              const value = answers[q.id];
              return (
                <li key={q.id}>
                  {q.label}:{' '}
                  <mark>
                    {value === undefined ? 'missing' : formatAnswer(q, value)}
                  </mark>
                </li>
              );
            })}
          </ul>
          <details open={showErrors || undefined}>
            <summary>Change an answer</summary>
            {letterQuestions.map(renderField)}
          </details>
        </section>
      )}

      {letterQuestions.length > 0 && otherQuestions.length > 0 && (
        <h2 className="section-title">
          {otherQuestions.length === 1
            ? 'Just 1 question left'
            : `Just ${otherQuestions.length} questions left`}
        </h2>
      )}
      {otherQuestions.map(renderField)}

      {showErrors && missing.length > 0 && (
        <p className="form-error" role="alert">
          Please answer the required questions marked above.
        </p>
      )}

      <div className="actions">
        <button type="submit" className="button button-primary">
          Get my action plan
        </button>
      </div>
    </form>
  );
}

const fieldId = (q: Question) => `q-${q.id}`;

interface FieldProps {
  question: Question;
  value: Answer | undefined;
  onChange: (value: Answer | undefined) => void;
  error: boolean;
}

function Field({ question: q, value, onChange, error }: FieldProps) {
  const id = fieldId(q);
  const helpId = q.helpText ? `${id}-help` : undefined;
  const label = (
    <>
      {q.label}
      {q.required && <span className="required"> (required)</span>}
    </>
  );
  const help = q.helpText && (
    <p id={helpId} className="help">
      {q.helpText}
    </p>
  );
  const errorText = error && <p className="field-error">This is required.</p>;

  if (q.type === 'boolean') {
    const choices: { label: string; value: Answer }[] = [
      { label: 'Yes', value: true },
      { label: 'No', value: false },
    ];
    if (q.allowUnsure) choices.push({ label: 'Not sure', value: UNSURE });
    return (
      <fieldset className={`field${error ? ' has-error' : ''}`}>
        <legend>{label}</legend>
        {help}
        <div className="choices" role="radiogroup" aria-describedby={helpId}>
          {choices.map((c, i) => (
            <label key={String(c.value)} className="choice">
              <input
                type="radio"
                id={i === 0 ? id : undefined}
                name={id}
                checked={value === c.value}
                onChange={() => onChange(c.value)}
              />
              {c.label}
            </label>
          ))}
        </div>
        {errorText}
      </fieldset>
    );
  }

  const common = {
    id,
    'aria-describedby': helpId,
    'aria-invalid': error || undefined,
  };

  let input;
  if (q.type === 'select') {
    input = (
      <select
        {...common}
        value={value === undefined ? '' : String(value)}
        onChange={(e) => onChange(e.target.value || undefined)}
      >
        <option value="">Choose…</option>
        {q.options?.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
        {q.allowUnsure && <option value={UNSURE}>Not sure</option>}
      </select>
    );
  } else if (q.type === 'number') {
    input = (
      <input
        {...common}
        type="number"
        inputMode="decimal"
        min={0}
        step="any"
        value={typeof value === 'number' ? value : ''}
        onChange={(e) => {
          const n = e.target.valueAsNumber;
          onChange(Number.isNaN(n) ? undefined : n);
        }}
      />
    );
  } else {
    input = (
      <input
        {...common}
        type={q.type === 'date' ? 'date' : 'text'}
        value={typeof value === 'string' && value !== UNSURE ? value : ''}
        onChange={(e) =>
          onChange(e.target.value.trim() ? e.target.value : undefined)
        }
      />
    );
  }

  return (
    <div className={`field${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {help}
      {input}
      {q.allowUnsure && q.type !== 'select' && (
        <label className="choice">
          <input
            type="checkbox"
            checked={value === UNSURE}
            onChange={(e) => onChange(e.target.checked ? UNSURE : undefined)}
          />
          Not sure
        </label>
      )}
      {errorText}
    </div>
  );
}
