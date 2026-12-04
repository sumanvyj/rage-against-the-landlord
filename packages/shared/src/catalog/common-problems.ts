import type { LegalSource, TenantIssue } from '../types.ts';
import { lockoutOrThreats } from './entry-lockout.ts';

const checked: Pick<LegalSource, 'checkedOn' | 'verifiedBy'> = {
  checkedOn: '2026-12-03',
  verifiedBy: 'ai-only',
};

const oag = {
  title: 'California Attorney General: Landlord-Tenant Issues',
  url: 'https://oag.ca.gov/tenants',
  jurisdiction: 'CA',
  ...checked,
} as const;

// Eviction Defense Collaborative, Housing Rights Committee and Rent Board.
const escalationResources = lockoutOrThreats.escalationResources;

const evictionNotice: TenantIssue = {
  id: 'eviction-notice',
  category: 'harassment',
  jurisdiction: 'SF',
  title: 'I got an eviction notice or court papers',
  shortDescription:
    'Your landlord gave you a notice to pay or move out, or you were served with an eviction case.',
  summary:
    'Get help today. Some notices give you only 3 days, and court papers have their own short deadline. A notice alone does not mean you must leave: only a judge can order you out.',
  keywords: [
    'evict',
    'eviction',
    'eviction notice',
    'notice to quit',
    'pay or quit',
    '3-day',
    'three day',
    '30-day',
    '60-day',
    'move out notice',
    'court papers',
    'summons',
    'unlawful detainer',
  ],
  workflow: 'urgent',
  eligibility: [
    'You rent your home in San Francisco.',
    'You got a written notice to pay, fix something or move out, or you got eviction court papers.',
  ],
  exceptions: [
    'Not every home is covered by the San Francisco just cause rules. Ask a counselor or lawyer about yours.',
  ],
  sources: [
    {
      id: 'courts-notice-days',
      title: 'California Courts Self-Help: Types of notices',
      citation: 'California Courts eviction guide',
      url: 'https://selfhelp.courts.ca.gov/eviction-tenant/notice-types',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'The number of days in the notice is the deadline for when you have to do what the notice says.',
    },
    {
      id: 'courts-answer',
      title: 'California Courts Self-Help: The eviction process for tenants',
      citation: 'California Courts eviction guide',
      url: 'https://selfhelp.courts.ca.gov/eviction-tenant',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'You must file your response papers within 10 days. If you don’t, the judge can decide the case without hearing from you.',
    },
    {
      id: 'sf-just-cause',
      title: 'San Francisco Rent Board: Overview of Just Cause Evictions',
      citation: 'S.F. Admin. Code § 37.9(a)',
      url: 'https://www.sf.gov/information--overview-just-cause-evictions',
      jurisdiction: 'SF',
      ...checked,
      quote:
        'In order to evict a tenant from a rental unit covered by the Rent Ordinance, a landlord must have a "just cause" reason',
    },
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Get qualified help today',
      description:
        'Call the Eviction Defense Collaborative at 415-659-9184. Tell them the date you got the notice or court papers.',
      sourceIds: ['courts-notice-days'],
    },
    {
      title: 'If you got court papers, respond on time',
      description:
        'You must file a response with the court, and the deadline can be 10 days. Ask for help confirming your exact deadline.',
      sourceIds: ['courts-answer'],
    },
    {
      title: 'Ask if the reason is allowed',
      description:
        'For homes covered by the Rent Ordinance, your landlord needs a just cause reason. A counselor can check your notice.',
      sourceIds: ['sf-just-cause'],
    },
  ],
  evidenceChecklist: [
    'The notice or court papers, with every page',
    'The date and how you got them',
    'Your lease and proof of rent payments',
    'Messages with your landlord',
  ],
  escalationResources,
};

const retaliation: TenantIssue = {
  id: 'retaliation',
  category: 'harassment',
  jurisdiction: 'CA',
  title: 'My landlord is punishing me for speaking up',
  shortDescription:
    'You asked for repairs or used your rights, and now your landlord is trying to evict you or take things away.',
  summary:
    'A landlord may not retaliate against you for using your rights, such as asking for repairs or questioning a rent increase.',
  keywords: [
    'retaliation',
    'retaliate',
    'retaliating',
    'punish',
    'revenge',
    'getting back at me',
    'after i complained',
    'because i complained',
    'after i asked',
    'after i reported',
  ],
  workflow: 'information',
  eligibility: [
    'You rent your home in California.',
    'Your landlord acted against you after you used your rights as a tenant.',
  ],
  exceptions: [
    'Your landlord may give another reason. A counselor or lawyer can help you look at the timing and the facts.',
    'If you got an eviction notice or court papers, get legal help today. The deadlines are short.',
  ],
  sources: [
    {
      id: 'oag-retaliation',
      citation: 'Cal. Civ. Code § 1942.5',
      ...oag,
      quote:
        'Landlords may not retaliate against tenants for exercising their rights.',
    },
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Write down what happened, in order',
      description:
        'Note the date you asked for repairs or complained, and the date of each thing your landlord did after that.',
      sourceIds: ['oag-retaliation'],
    },
    {
      title: 'Talk to a tenant counselor or lawyer',
      description: 'Bring your dates and messages. Ask what you can do next.',
      sourceIds: [],
    },
  ],
  evidenceChecklist: [
    'Your repair requests or complaints, with dates',
    'Notices and messages your landlord sent afterward',
    'Any city inspection reports',
  ],
  escalationResources,
};

const discrimination: TenantIssue = {
  id: 'discrimination',
  category: 'harassment',
  jurisdiction: 'CA',
  title: 'My landlord is discriminating against me',
  shortDescription:
    'You were refused a home or treated worse because of who you are, a disability, or a Section 8 voucher.',
  summary:
    'California landlords may not treat you worse because of things like race, religion, gender, disability, family, immigration status or a Section 8 voucher.',
  keywords: [
    'discrimination',
    'discriminate',
    'discriminating',
    'racist',
    'race',
    'disability',
    'immigration status',
    'section 8',
    'voucher',
    'refused to rent',
    'service animal',
  ],
  workflow: 'information',
  eligibility: [
    'You rent, or tried to rent, a home in California.',
    'You think you were treated worse because of a protected characteristic.',
  ],
  exceptions: [
    'Not all unfair treatment is illegal discrimination. A lawyer can tell you whether the law covers what happened.',
  ],
  sources: [
    {
      id: 'oag-discrimination',
      citation: 'California Attorney General tenant guidance',
      ...oag,
      quote:
        'Discrimination may take many different forms, but can include refusing to rent to a certain tenant, providing a tenant with less favorable rental terms, targeting certain tenants for eviction, or more.',
    },
    {
      id: 'oag-discrimination-help',
      citation: 'California Attorney General tenant guidance',
      ...oag,
      quote:
        'You can also file a complaint with the California Civil Rights Department.',
    },
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Write down what was said and done',
      description:
        'Note dates, names and exact words. Save listings, applications and messages.',
      sourceIds: ['oag-discrimination'],
    },
    {
      title: 'Talk to a lawyer or file a complaint',
      description:
        'You can file a complaint with the California Civil Rights Department. Ask soon, because deadlines may apply.',
      sourceIds: ['oag-discrimination-help'],
    },
  ],
  evidenceChecklist: [
    'Texts, emails, voicemails and letters',
    'The rental listing and your application',
    'Names of witnesses',
  ],
  escalationResources,
};

const pests: TenantIssue = {
  id: 'pests',
  category: 'repairs',
  jurisdiction: 'CA',
  title: 'My home has rats, roaches or other pests',
  shortDescription:
    'There are pests in your home and your landlord has not dealt with them.',
  summary:
    'California landlords must keep rental homes free from roaches, rats and other vermin. If yours does not act, you can call 311 for help.',
  keywords: [
    'pests',
    'rats',
    'mice',
    'mouse',
    'rodents',
    'roach',
    'cockroach',
    'vermin',
    'infestation',
    'infested',
    'exterminator',
  ],
  workflow: 'information',
  eligibility: [
    'You rent a home in San Francisco.',
    'Your home has rats, mice, roaches or other vermin.',
  ],
  exceptions: ['Tenants must keep their own unit clean and sanitary.'],
  sources: [
    {
      id: 'oag-vermin',
      citation: 'Cal. Civ. Code § 1941.1',
      ...oag,
      quote: 'keeping the property free from roaches, rats, and other vermin',
    },
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Tell your landlord in writing',
      description:
        'Say what you saw, where and when, and ask for a treatment date. Keep a copy.',
      sourceIds: ['oag-vermin'],
    },
    {
      title: 'Ask the city for help',
      description:
        'If your landlord does not act, call 311 and ask how to report pests in a rental home.',
      sourceIds: [],
    },
  ],
  evidenceChecklist: [
    'Dated photos or videos of pests, droppings or damage',
    'Your messages to your landlord and any replies',
  ],
  escalationResources: escalationResources.slice(1),
};

const depositTooHigh: TenantIssue = {
  id: 'move-in-fees',
  category: 'deposits',
  jurisdiction: 'CA',
  title: 'My move-in fee or deposit seems too high',
  shortDescription:
    'Your landlord wants more than one month of rent as a deposit, or adds move-in, pet or cleaning fees.',
  summary:
    'For most California rentals, a security deposit can be no more than one month of rent. A fee with another name, such as a move-in fee, can count as part of the deposit.',
  keywords: [
    'move-in fee',
    'move in fee',
    'cleaning fee',
    'pet deposit',
    'pet fee',
    'two months',
    'deposit too high',
    'extra fees',
  ],
  workflow: 'information',
  eligibility: [
    'You rent, or are about to rent, a home in California.',
    'You were asked for more than one month of rent as a deposit, counting move-in fees.',
  ],
  exceptions: [
    'The one-month limit covers most rentals, not all. Ask a counselor about yours.',
  ],
  sources: [
    {
      id: 'oag-deposit-limit',
      citation: 'Cal. Civ. Code § 1950.5',
      ...oag,
      quote:
        'For most residential rental properties, landlords may only charge a security deposit of up to one month’s rent.',
    },
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Add up what you were charged',
      description:
        'Add the deposit and any move-in, pet or cleaning fees. Compare the total with one month of rent.',
      sourceIds: ['oag-deposit-limit'],
    },
    {
      title: 'Ask your landlord to explain in writing',
      description:
        'Ask what each fee is for. Keep the reply, then ask a tenant counselor to check it.',
      sourceIds: [],
    },
  ],
  evidenceChecklist: [
    'Your lease and the list of move-in charges',
    'Receipts or bank records',
    'Messages about the fees',
  ],
  escalationResources: escalationResources.slice(1),
};

export const commonProblemIssues: TenantIssue[] = [
  evictionNotice,
  retaliation,
  discrimination,
  pests,
  depositTooHigh,
];
