import type { LegalSource } from '@ratl/shared';

export const METHODOLOGY_URL =
  'https://github.com/sumanvyj/rage-against-the-landlord/blob/main/docs/methodology.md';

/** Most recent checkedOn date across the given sources, if any. */
export function latestCheckedOn(sources: LegalSource[]): string | undefined {
  return sources
    .map((s) => s.checkedOn)
    .sort()
    .at(-1);
}

export function disclaimerText(checkedOn?: string): string {
  const base =
    'Rage Against the Landlord provides AI-assisted legal information, not legal advice or representation. Laws change; verify with the linked sources or a tenant counselor.';
  return checkedOn ? `${base} Sources checked on ${checkedOn}.` : base;
}
