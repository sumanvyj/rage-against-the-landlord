import type { LegalSource, Resource, TenantIssue } from '../types.ts';

const checked: Pick<LegalSource, 'checkedOn' | 'verifiedBy'> = {
  checkedOn: '2026-12-03',
  verifiedBy: 'ai-only',
};

const ENTRY_PAGE = 'https://www.sf.gov/information--landlord-access-unit';

const rentBoard: Resource = {
  title: 'San Francisco Rent Board counselors',
  description:
    'Free counseling on Rent Ordinance topics at 415-252-4600, weekdays 9 am to 12 pm and 1 pm to 4 pm. They cannot give legal advice.',
  url: 'https://www.sf.gov/speak-rent-board-counselor',
};

const housingRights: Resource = {
  title: 'Housing Rights Committee of San Francisco',
  description:
    'Tenant counseling at 415-703-8644. Check the page for current hours. They do not give legal advice.',
  url: 'https://www.hrcsf.org/tenant-counseling-services',
};

const entryWithoutNotice: TenantIssue = {
  id: 'entry-without-notice',
  category: 'privacy',
  jurisdiction: 'CA',
  title: 'My landlord comes in without notice',
  shortDescription:
    'Your landlord or their agent enters your home without telling you in writing first.',
  summary:
    'In California, a landlord can enter your home only for certain reasons, and usually must give you at least 24 hours written notice. They must also come during normal business hours unless you agree to another time.',
  keywords: [
    'privacy',
    'entry',
    'enter',
    'entered',
    'came in',
    'walked in',
    'without notice',
    'without permission',
    '24 hours',
    'inspection',
    'showing',
  ],
  workflow: 'information',
  eligibility: [
    'You rent your home in California.',
    'Your landlord or their agent came in without proper notice.',
  ],
  exceptions: [
    'Written notice is not needed in an emergency, if you have moved out or abandoned the home, or if you agree to the entry.',
    'To show a home that is for sale, 24 hours notice in person or by phone is usually enough, if the landlord told you in writing within the past 120 days that it is for sale.',
    'Notice sent by mail must be mailed at least six days before the entry.',
  ],
  sources: [
    {
      id: 'sf-entry-notice',
      title: 'San Francisco Rent Board: Landlord Access to a Unit',
      citation: 'Cal. Civ. Code § 1954',
      url: ENTRY_PAGE,
      jurisdiction: 'CA',
      ...checked,
      quote:
        'Tenants must be provided with at least 24-hours written notice before the landlord enters the unit.',
    },
    {
      id: 'sf-entry-refusal',
      title: 'San Francisco Rent Board: Landlord Access to a Unit',
      citation: 'Cal. Civ. Code § 1954',
      url: ENTRY_PAGE,
      jurisdiction: 'SF',
      ...checked,
      quote:
        'If a tenant unreasonably refuses to give the landlord access to the unit, that could be the basis for a',
    },
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Write down each entry',
      description:
        'Note the date, time, who came in, the reason they gave and any notice you received.',
      sourceIds: [],
    },
    {
      title: 'Ask for written notice',
      description:
        'Send your landlord a short message asking for at least 24 hours written notice before they come in. Keep a copy.',
      sourceIds: ['sf-entry-notice'],
    },
    {
      title: 'If it keeps happening, talk to a tenant counselor',
      description:
        'Get advice before you refuse entry. Unreasonably refusing a proper request could put your housing at risk.',
      sourceIds: ['sf-entry-refusal'],
    },
  ],
  evidenceChecklist: [
    'A log of each entry, with dates and times',
    'Any entry notices you received',
    'Messages with your landlord about entry',
    'Photos or video of the entry, if you have them',
  ],
  escalationResources: [rentBoard, housingRights],
};

export const lockoutOrThreats: TenantIssue = {
  id: 'lockout-or-threats',
  category: 'harassment',
  jurisdiction: 'SF',
  title: 'My landlord locked me out, cut my utilities or is threatening me',
  shortDescription:
    'Your landlord changed the locks, shut off utilities, removed your things or is threatening you.',
  summary:
    'Get help today. A landlord cannot lock you out, shut off your utilities or harass you to make you leave. They must go through the court eviction process.',
  keywords: [
    'locked out',
    'lockout',
    'changed the locks',
    'utilities',
    'shut off',
    'water',
    'electricity',
    'power',
    'threat',
    'threatening',
    'harassment',
    'intimidation',
    'illegal eviction',
    'belongings',
  ],
  workflow: 'urgent',
  eligibility: [
    'You rent your home in San Francisco.',
    'Your landlord locked you out, shut off utilities, removed your things or is threatening you.',
  ],
  exceptions: [
    'A sheriff can remove a tenant after a court judgment. If you have court papers or a sheriff notice, get legal help right away.',
    'Ask a counselor or lawyer whether the San Francisco harassment rules cover your home.',
  ],
  sources: [
    {
      id: 'oag-lockouts',
      title: 'California Attorney General: Landlord-Tenant Issues',
      citation: 'Cal. Civ. Code § 789.3',
      url: 'https://oag.ca.gov/tenants',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'A tenant who has been locked out should consult a lawyer about their rights, including returning to their unit and getting damages from the landlord.',
    },
    {
      id: 'sf-evictions',
      title: 'San Francisco Rent Board: Evictions in San Francisco',
      citation: 'San Francisco Rent Board guidance',
      url: 'https://www.sf.gov/evictions-san-francisco',
      jurisdiction: 'SF',
      ...checked,
      quote:
        'shut off utilities, or engage in harassing behavior to remove a tenant. They must follow the legal process.',
    },
    {
      id: 'sf-harassment',
      title: 'San Francisco Rent Ordinance: Tenant Harassment',
      citation: 'S.F. Admin. Code § 37.10B',
      url: 'https://www.sf.gov/information--sec-3710b-tenant-harassment',
      jurisdiction: 'SF',
      ...checked,
      quote: 'Threaten the tenant, by word or gesture, with physical harm',
    },
    {
      id: 'sf-report',
      title: 'San Francisco Rent Board: Report a wrongful eviction',
      citation: 'San Francisco Rent Board guidance',
      url: 'https://www.sf.gov/report-wrongful-eviction',
      jurisdiction: 'SF',
      ...checked,
      quote:
        'If a tenant believes an eviction or attempted eviction is unlawful, the tenant may file a Report of Alleged Wrongful Eviction',
    },
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Get qualified help today',
      description:
        'If you are in danger, call 911 first. Then call the Eviction Defense Collaborative at 415-659-9184. Tell them you are locked out, without utilities or being threatened.',
      sourceIds: ['oag-lockouts', 'sf-evictions'],
    },
    {
      title: 'Save proof if it is safe',
      description:
        'Take photos of the locks, shutoffs or damage. Keep every message and write down what happened and when.',
      sourceIds: ['sf-harassment'],
    },
    {
      title: 'Report it to the Rent Board',
      description:
        'You can file a Report of Alleged Wrongful Eviction. This does not replace getting legal help today.',
      sourceIds: ['sf-report'],
    },
  ],
  evidenceChecklist: [
    'Lease, mail or bills showing you live there',
    'Photos or video of changed locks, shutoffs or damage',
    'Texts, emails, voicemails or notices from your landlord',
    'Dates, times and names of witnesses',
    'Any court papers or sheriff notices',
  ],
  escalationResources: [
    {
      title: 'Eviction Defense Collaborative',
      description:
        'Free legal help for San Francisco tenants facing eviction. Call 415-659-9184 or check the page for drop-in hours at 976 Mission Street.',
      url: 'https://evictiondefense.org/legal-assistance-services/',
    },
    housingRights,
    rentBoard,
  ],
};

export const entryLockoutIssues: TenantIssue[] = [
  entryWithoutNotice,
  lockoutOrThreats,
];
