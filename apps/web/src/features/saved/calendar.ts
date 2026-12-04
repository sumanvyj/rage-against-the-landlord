/** A calendar file made on the device: an all-day event, reminder at 9 am. */
export function calendarLink(date: string, label: string): string {
  const day = date.replaceAll('-', '');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Rage Against the Landlord//EN',
    'BEGIN:VEVENT',
    `UID:${day}-deadline@rage-against-the-landlord`,
    `DTSTAMP:${day}T000000Z`,
    `DTSTART;VALUE=DATE:${day}`,
    `SUMMARY:${label.replace(/[\\,;]/g, '\\$&')}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:Reminder',
    'TRIGGER:PT9H',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join('\r\n') + '\r\n')}`;
}
