import type { Answers, TenantIssue } from '@ratl/shared';
import { useI18n } from '../../i18n/I18nProvider.tsx';
import { findAnswers } from './findAnswers.ts';
import { PhotoButton } from './PhotoReader.tsx';
import { sortComplaint } from './sortComplaint.ts';

export interface ComplaintBoxProps {
  issues: TenantIssue[];
  text: string;
  setText: (change: (prev: string) => string) => void;
  onChoose: (issue: TenantIssue, answers: Answers) => void;
}

/** Say it all in one go; it's sorted by problem as you type. */
export function ComplaintBox({
  issues,
  text,
  setText,
  onChoose,
}: ComplaintBoxProps) {
  const { t } = useI18n();
  const sorted = sortComplaint(text, issues);

  const choose = (issue: TenantIssue) =>
    onChoose(
      issue,
      Object.fromEntries(
        findAnswers(text, issue.questions).map((f) => [f.questionId, f.value]),
      ),
    );

  return (
    <section className="complaint">
      <label className="search-label" htmlFor="complaint">
        {t.discovery.searchLabel}
      </label>
      <textarea
        id="complaint"
        rows={5}
        value={text}
        placeholder="Just tell us everything. I moved out October 15 and they still have my $2,400 deposit. There was mold too."
        onChange={(e) => setText(() => e.target.value)}
      />
      <PhotoButton
        label="Add a photo of a letter"
        onText={(letter) => {
          if (!/[a-z]{3,} [a-z]{2,} [a-z]{2,}/i.test(letter))
            return "We couldn't read that photo. Try again, closer and with more light.";
          setText((prev) => [prev.trim(), letter.trim()].join('\n\n').trim());
          return undefined;
        }}
      />
      <p className="help">Nothing you type or add leaves this device.</p>
      <div aria-live="polite">
        {text.trim().length > 20 && sorted.length === 0 && (
          <p>We can't tell what this is about yet. Add more, or pick below.</p>
        )}
        {sorted.map(({ category, said, issues: matches }) => (
          <section key={category} className="reader">
            <h2>{t.categories[category]}</h2>
            {said.map((s) => (
              <blockquote key={s}>{s}</blockquote>
            ))}
            <div className="reader-choices">
              {matches.map((issue) => (
                <button
                  key={issue.id}
                  type="button"
                  className="button button-primary"
                  onClick={() => choose(issue)}
                >
                  {issue.title} →
                </button>
              ))}
            </div>
            {matches.length === 0 && (
              <p>
                No guide for this yet.{' '}
                <a href="https://www.sf.gov/speak-rent-board-counselor">
                  Talk to a Rent Board counselor
                </a>
              </p>
            )}
          </section>
        ))}
      </div>
    </section>
  );
}
