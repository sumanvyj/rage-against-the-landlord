import { UNSURE, type Answer, type Answers, type Question } from '@ratl/shared';
import { useI18n } from '../../i18n/I18nProvider.tsx';
import './reader.css';

/** Unanswered questions that decide the plan and take one tap to answer. */
export const oneTapQuestions = (questions: Question[], answers: Answers) =>
  questions.filter(
    (q) =>
      q.affectsEligibility &&
      answers[q.id] === undefined &&
      (q.type === 'select' || q.type === 'boolean'),
  );

export function MissingQuestions({
  questions,
  lang,
  onAnswer,
}: {
  questions: Question[];
  lang?: string;
  onAnswer: (id: string, value: Answer) => void;
}) {
  const { t } = useI18n();
  return questions.map((q) => {
    const choices: { label: string; value: Answer }[] =
      q.type === 'select'
        ? [...(q.options ?? [])]
        : [
            { label: t.intake.yes, value: true },
            { label: t.intake.no, value: false },
          ];
    if (q.allowUnsure) choices.push({ label: t.intake.unsure, value: UNSURE });
    return (
      <section key={q.id} className="reader">
        <h2 lang={lang}>{q.label}</h2>
        <div className="reader-choices">
          {choices.map((c) => (
            <button
              key={String(c.value)}
              type="button"
              className="button"
              lang={lang}
              onClick={() => onAnswer(q.id, c.value)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </section>
    );
  });
}
