import type { Timeline } from '@ratl/shared';
import { useI18n } from '../../i18n/I18nProvider.tsx';
import { formatDate } from './format.ts';
import './reader.css';

export function CaseTimeline({
  timeline: { daysLate, confirmed, events },
  today,
}: {
  timeline: Timeline;
  today: string;
}) {
  const { t, locale } = useI18n();
  return (
    <section className="timeline">
      <h2>
        {daysLate > 0
          ? confirmed
            ? t.timeline.late(daysLate)
            : t.timeline.passed(daysLate)
          : daysLate === 0
            ? t.timeline.dueToday
            : t.timeline.left(-daysLate)}
      </h2>
      <ol>
        {[...events, { date: today, label: t.timeline.today }]
          .sort((a, b) => a.date.localeCompare(b.date))
          .map((e) => (
            <li key={e.label}>
              <time dateTime={e.date}>{formatDate(e.date, locale)}</time>{' '}
              {e.label}
            </li>
          ))}
      </ol>
    </section>
  );
}
