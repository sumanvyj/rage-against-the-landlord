import type { Timeline } from '@ratl/shared';
import { formatDate } from './format.ts';
import './reader.css';

const days = (n: number) => `${n} ${n === 1 ? 'day' : 'days'}`;

export function deadlineText({
  daysLate,
  confirmed,
}: Pick<Timeline, 'daysLate' | 'confirmed'>): string {
  if (daysLate > 0)
    return confirmed
      ? `Your landlord is ${days(daysLate)} late.`
      : `The deadline passed ${days(daysLate)} ago.`;
  if (daysLate === 0) return "Today is your landlord's deadline.";
  return `Your landlord has ${days(-daysLate)} left.`;
}

export function CaseTimeline({
  timeline: { daysLate, confirmed, events },
  today,
}: {
  timeline: Timeline;
  today: string;
}) {
  return (
    <section className="timeline">
      <h2>{deadlineText({ daysLate, confirmed })}</h2>
      <ol>
        {[...events, { date: today, label: 'Today' }]
          .sort((a, b) => a.date.localeCompare(b.date))
          .map((e) => (
            <li key={e.label}>
              <time dateTime={e.date}>{formatDate(e.date)}</time> {e.label}
            </li>
          ))}
      </ol>
    </section>
  );
}
