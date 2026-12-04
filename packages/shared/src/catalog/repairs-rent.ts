import type { LegalSource, TenantIssue } from '../types.ts';

const OAG_TENANTS = 'https://oag.ca.gov/tenants';
const SF_REPAIRS = 'https://www.sf.gov/information--handling-repair-problems';
const SF_BUILDING_COMPLAINT = 'https://www.sf.gov/report-building-problem';
const SF_RENT_INCREASES =
  'https://www.sf.gov/learn-about-rent-increases-san-francisco';
const SF_RENT_PETITION =
  'https://www.sf.gov/report-unlawful-rent-increase-or-request-review-your-rent-history';

const checked: Pick<LegalSource, 'checkedOn' | 'verifiedBy'> = {
  checkedOn: '2026-12-03',
  verifiedBy: 'ai-only',
};

const rentBoardCounselors = {
  title: 'San Francisco Rent Board counselors',
  description:
    'Free counseling on Rent Ordinance topics at 415-252-4600. They cannot give legal advice.',
  url: 'https://www.sf.gov/speak-rent-board-counselor',
};

const repairsNotMade: TenantIssue = {
  id: 'repairs-not-made',
  category: 'repairs',
  jurisdiction: 'CA',
  title: "My landlord won't make repairs",
  shortDescription:
    'Your home has mold, leaks, no heat or another serious problem, and your landlord has not fixed it.',
  summary:
    'California landlords must keep rental homes safe and well maintained. In San Francisco, you can ask a city inspector to check the problem.',
  keywords: [
    'repairs',
    'mold',
    'leak',
    'water damage',
    'heat',
    'heater',
    'plumbing',
    'hot water',
    'rats',
    'roaches',
    'broken',
    'habitability',
    'building inspection',
  ],
  workflow: 'information',
  eligibility: [
    'You rent a home in San Francisco.',
    'Your home has a health or safety problem that needs repair.',
  ],
  exceptions: ['If you caused the damage, you may have to pay for the repair.'],
  sources: [
    {
      id: 'oag-habitability',
      title: 'California Attorney General: Landlord-Tenant Issues',
      citation: 'Cal. Civ. Code § 1941.1',
      url: OAG_TENANTS,
      jurisdiction: 'CA',
      ...checked,
      quote:
        'Landlords are required to keep residential units safe and well-maintained.',
    },
    {
      id: 'oag-mold',
      title: 'California Attorney General: Know Your Rights, Habitability',
      citation: 'California Attorney General tenant guide',
      url: 'https://oag.ca.gov/system/files/media/Know-Your-Rights-Habitability-English.pdf',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'Repairs to prevent and fix health hazards, such as fire hazards, visible mold, or dampness.',
    },
    {
      id: 'sf-repair-steps',
      title: 'San Francisco Rent Board: Handling Repair Problems',
      citation: 'Rent Board Topics 260 and 261',
      url: SF_REPAIRS,
      jurisdiction: 'SF',
      ...checked,
      quote:
        'Write a letter to the landlord and list the problems you want fixed.',
    },
    {
      id: 'sf-building-complaint',
      title:
        'San Francisco Department of Building Inspection: Report a building problem',
      citation: 'Department of Building Inspection complaint process',
      url: SF_BUILDING_COMPLAINT,
      jurisdiction: 'SF',
      ...checked,
      quote:
        'After you file a complaint, we will send an inspector to investigate within 72 hours.',
    },
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Ask for repairs in writing',
      description:
        'List each problem and ask for a repair date. Keep a copy, and take photos or videos.',
      sourceIds: ['oag-habitability', 'oag-mold', 'sf-repair-steps'],
    },
    {
      title: 'Follow up if nothing happens',
      description:
        'The Rent Board says 30 days is reasonable for most repairs, but one or two days may be reasonable for critical problems, such as no heat in cold weather.',
      sourceIds: ['sf-repair-steps'],
    },
    {
      title: 'Ask the city to inspect',
      description:
        'File a complaint with the Department of Building Inspection online or by calling 311. You can stay anonymous, but complaint records are public.',
      sourceIds: ['sf-building-complaint'],
    },
    {
      title: 'Ask a Rent Board counselor about your options',
      description:
        'You may be able to petition for a lower rent while the problem continues. Get advice before you change what you pay.',
      sourceIds: ['sf-repair-steps'],
    },
  ],
  evidenceChecklist: [
    'Dated photos or videos of the problem',
    'Your repair requests and any replies',
    'A log of calls and what was said',
    'Any city inspection report or notice of violation',
  ],
  escalationResources: [
    {
      title: 'Department of Building Inspection complaints',
      description: 'Report unsafe living conditions online or by calling 311.',
      url: SF_BUILDING_COMPLAINT,
    },
    rentBoardCounselors,
  ],
};

const rentIncrease: TenantIssue = {
  id: 'rent-increase',
  category: 'rent',
  jurisdiction: 'SF',
  title: 'My rent increase seems too high',
  shortDescription:
    'Your landlord raised your rent by a lot, or did not give you proper notice.',
  summary:
    'If your San Francisco home is rent controlled, the yearly increase is limited. The limit is 1.6% for increases that take effect from March 1, 2026 through February 28, 2027. Your landlord must also give you written notice.',
  keywords: [
    'rent increase',
    'raise rent',
    'raised my rent',
    'rent too high',
    'rent control',
    'rent notice',
    'allowable increase',
    'banked increase',
    '30 days',
    '90 days',
  ],
  workflow: 'information',
  eligibility: [
    'You rent a home in San Francisco.',
    'Your landlord has raised your rent or told you they will.',
  ],
  exceptions: [
    'Not every home is rent controlled. A separate state limit may apply if yours is not.',
    'An increase above the yearly limit can be allowed. For example, a landlord may add increases saved from earlier years or pass on some costs.',
  ],
  sources: [
    {
      id: 'sf-allowed-increase',
      title: 'San Francisco Rent Board: Learn about rent increases',
      citation: 'San Francisco Rent Ordinance; Rent Board Topic 050',
      url: SF_RENT_INCREASES,
      jurisdiction: 'SF',
      ...checked,
      quote:
        'Effective March 1, 2026, the allowed rent increase percentage is 1.6%. The percentage is effective through February 28, 2027.',
    },
    {
      id: 'sf-increase-notice',
      title: 'San Francisco Rent Board: Giving notice of a rent increase',
      citation: 'Rent Board Topic 050',
      url: SF_RENT_INCREASES,
      jurisdiction: 'SF',
      ...checked,
      quote: '30-day written notice of the proposed rent increase',
    },
    {
      id: 'oag-rent-cap',
      title: 'California Attorney General: Landlord-Tenant Issues',
      citation: 'Cal. Civ. Code § 1947.12',
      url: OAG_TENANTS,
      jurisdiction: 'CA',
      ...checked,
      quote:
        'The Tenant Protection Act caps rent increases for most residential tenants in California.',
    },
    {
      id: 'sf-rent-petition',
      title: 'San Francisco Rent Board: Report an unlawful rent increase',
      citation: 'Rent Board Tenant Petition, Form C',
      url: SF_RENT_PETITION,
      jurisdiction: 'SF',
      ...checked,
      quote: 'There is no charge for filing the petition',
    },
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Check your notice',
      description:
        'It must be in writing and arrive at least 30 days before the increase, or 90 days if the increase is more than 10%. Add 5 days if it was mailed.',
      sourceIds: ['sf-increase-notice'],
    },
    {
      title: 'Find out which limit applies',
      description:
        'Ask a Rent Board counselor if your home is rent controlled. If it is not, ask about the state limit.',
      sourceIds: ['sf-allowed-increase', 'oag-rent-cap'],
    },
    {
      title: 'Compare the increase with the limit',
      description:
        'For rent-controlled homes, use the percentage in effect on the day the increase starts. It changes to 2.3% on March 1, 2027.',
      sourceIds: ['sf-allowed-increase'],
    },
    {
      title: 'Ask the Rent Board to review it',
      description:
        'If your home is rent controlled and the increase looks wrong, you can file a free petition.',
      sourceIds: ['sf-rent-petition'],
    },
  ],
  evidenceChecklist: [
    'Lease or rental agreement',
    'The rent increase notice, and the envelope if it was mailed',
    'Earlier rent increase notices',
    'Proof of the rent you have paid',
  ],
  escalationResources: [
    rentBoardCounselors,
    {
      title: 'Rent Board petition for an unlawful rent increase',
      description: 'Forms and instructions for asking for a review.',
      url: SF_RENT_PETITION,
    },
  ],
};

export const repairsRentIssues: TenantIssue[] = [repairsNotMade, rentIncrease];
