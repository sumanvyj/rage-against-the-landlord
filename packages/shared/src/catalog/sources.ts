// Shared source and resource helpers for the informational catalog entries.
// Every quote must appear verbatim on the linked page; sources stay 'ai-only'
// until a human opens the URL and matches the quote.

import type { Jurisdiction, LegalSource, Resource } from '../types.ts';

export const CHECKED_ON = '2026-12-03';

export const AG_TENANTS_URL = 'https://oag.ca.gov/tenants';
export const SF_GOV = 'https://www.sf.gov/';

export const pageSource = (
  id: string,
  jurisdiction: Jurisdiction,
  url: string,
  title: string,
  citation: string,
  quote: string,
): LegalSource => ({
  id,
  title,
  citation,
  url,
  jurisdiction,
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote,
});

/** A quote from the California Attorney General's tenant rights page. */
export const agSource = (id: string, citation: string, quote: string) =>
  pageSource(
    id,
    'CA',
    AG_TENANTS_URL,
    'California Attorney General: Tenants’ Rights',
    `${citation} (as summarized by the Attorney General)`,
    quote,
  );

/** A quote from an SF Rent Board page on sf.gov (slug without leading slash). */
export const sfSource = (
  id: string,
  slug: string,
  title: string,
  citation: string,
  quote: string,
) => pageSource(id, 'SF', `${SF_GOV}${slug}`, title, citation, quote);

export const rentBoardCounseling: Resource = {
  title: 'SF Rent Board counseling',
  description:
    'Free general information from Rent Board counselors by phone at 415-252-4600, or in person at 25 Van Ness Avenue, Suite 700.',
  url: `${SF_GOV}departments--rent-board`,
};

export const evictionNoticeHelp: Resource = {
  title: 'SF Rent Board: What to do if you get an eviction notice',
  description:
    'If you receive an Unlawful Detainer (court eviction papers), contact the Eviction Defense Collaborative right away at 415-659-9184.',
  url: `${SF_GOV}information--what-do-eviction-notice`,
};

export const lawHelpCA: Resource = {
  title: 'LawHelpCA: find free legal aid',
  description:
    'Search for free or low-cost legal aid near you. Recommended by the California Attorney General.',
  url: 'https://www.lawhelpca.org/',
};

export const agTenantsResource: Resource = {
  title: 'California Attorney General: Tenants’ Rights',
  description:
    'Plain-language summary of statewide tenant protections, with links to Know Your Rights guides.',
  url: AG_TENANTS_URL,
};
