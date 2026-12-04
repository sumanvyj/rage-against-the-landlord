import { buildTimeline, type Answers, type TenantIssue } from '@ratl/shared';
import { hrefFor } from '../../lib/routing.ts';
import { deadlineText } from '../reader/CaseTimeline.tsx';
import { formatDate } from '../reader/format.ts';
import { calendarLink } from './calendar.ts';
import './saved.css';

/** The tenant's cases and their deadlines, first thing on the homepage. */
export function SavedCases({
  issues,
  answers,
  today,
}: {
  issues: TenantIssue[];
  answers: Record<string, Answers>;
  today: string;
}) {
  const cases = issues.filter((i) => i.workflow === 'guided' && answers[i.id]);
  if (cases.length === 0) return null;

  return (
    <section className="saved-cases" aria-label="Your cases">
      {cases.map((issue) => {
        const timeline = buildTimeline(issue, answers[issue.id]!, today);
        const deadline = timeline?.events.at(-1);
        return (
          <div key={issue.id} className="timeline">
            <h2>{timeline ? deadlineText(timeline) : issue.title}</h2>
            {timeline && deadline && (
              <p>
                {deadline.label}: {formatDate(deadline.date)}.
                {!timeline.confirmed &&
                  ' Not confirmed yet: finish your answers to check.'}
              </p>
            )}
            <div className="actions">
              <a
                className="button"
                href={hrefFor({ name: 'plan', id: issue.id })}
              >
                Open my plan
              </a>
              {timeline && deadline && timeline.daysLate < 0 && (
                <a
                  className="button"
                  href={calendarLink(deadline.date, deadline.label)}
                  download="deadline.ics"
                >
                  Add deadline to calendar
                </a>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}
