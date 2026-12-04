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
  /** Title to show for an issue in the reader's language. */
  titleOf?: (issue: TenantIssue) => string;
}

/** Say it all in one go; it's sorted by problem as you type. */
export function ComplaintBox({
  issues,
  text,
  setText,
  onChoose,
  titleOf = (issue) => issue.title,
}: ComplaintBoxProps) {
  const { t, locale } = useI18n();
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
        placeholder={t.reader.complaintPlaceholder}
        onChange={(e) => setText(() => e.target.value)}
      />
      <PhotoButton
        label={t.reader.addLetterPhoto}
        onText={(letter) => {
          if (!/[a-z]{3,} [a-z]{2,} [a-z]{2,}/i.test(letter))
            return t.reader.unreadablePhoto;
          setText((prev) => [prev.trim(), letter.trim()].join('\n\n').trim());
          return undefined;
        }}
      />
      <p className="help">{t.reader.privacy}</p>
      {locale !== 'en' && <p className="help">{t.reader.englishOnly}</p>}
      <div aria-live="polite">
        {text.trim().length > 20 && sorted.length === 0 && (
          <p>{t.reader.unsorted}</p>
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
                  {titleOf(issue)} →
                </button>
              ))}
            </div>
            {matches.length === 0 && (
              <p>
                {t.reader.noGuide}{' '}
                <a href="https://www.sf.gov/speak-rent-board-counselor">
                  {t.reader.counselorLink}
                </a>
              </p>
            )}
          </section>
        ))}
      </div>
    </section>
  );
}
