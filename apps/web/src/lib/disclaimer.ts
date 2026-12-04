import type { LegalSource } from '@ratl/shared';
import type { Messages } from '../i18n/messages/en.ts';

export const METHODOLOGY_URL =
  'https://github.com/sumanvyj/rage-against-the-landlord/blob/main/docs/methodology.md';

/** Most recent checkedOn date across the given sources, if any. */
export function latestCheckedOn(sources: LegalSource[]): string | undefined {
  return sources
    .map((s) => s.checkedOn)
    .sort()
    .at(-1);
}

export function disclaimerText(t: Messages, checkedOn?: string): string {
  return checkedOn
    ? `${t.layout.disclaimer} ${t.layout.disclaimerChecked(checkedOn)}`
    : t.layout.disclaimer;
}
