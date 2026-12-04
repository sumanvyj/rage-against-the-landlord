const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

/**
 * Parses a 'YYYY-MM-DD' calendar date to a UTC day number (days since the
 * epoch). Returns undefined for anything that is not a real calendar date.
 * Working in UTC avoids timezone and daylight-saving drift.
 */
export function toDayNumber(value: string): number | undefined {
  const match = ISO_DATE.exec(value);
  if (!match) return undefined;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const ms = Date.UTC(year, month - 1, day);
  const check = new Date(ms);
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return undefined;
  }
  return Math.round(ms / MS_PER_DAY);
}

/** Whole calendar days from `from` to `to`, or undefined if either is invalid. */
export function daysBetween(from: string, to: string): number | undefined {
  const start = toDayNumber(from);
  const end = toDayNumber(to);
  if (start === undefined || end === undefined) return undefined;
  return end - start;
}
