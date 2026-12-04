import type { LegalSource, TenantIssue } from '../types.ts';

const COURTS_GUIDE =
  'https://selfhelp.courts.ca.gov/guide-security-deposits-california';

const checked: Pick<LegalSource, 'checkedOn' | 'verifiedBy'> = {
  checkedOn: '2026-12-03',
  verifiedBy: 'ai-only',
};

const depositNotReturned: TenantIssue = {
  id: 'deposit-not-returned',
  category: 'deposits',
  jurisdiction: 'CA',
  title: "My landlord hasn't returned my deposit",
  shortDescription:
    'You moved out and have not received your security deposit or a list of deductions.',
  summary:
    'In California, a landlord has 21 days after you move out to return your security deposit. If they keep any of it, they must send an itemized statement of the deductions and return the rest.',
  keywords: [
    'deposit',
    'security deposit',
    'moved out',
    'move out',
    'move-out',
    'refund',
    'deductions',
    'itemized statement',
    'cleaning fee',
    'damage deposit',
    'pet deposit',
    '21 days',
  ],
  workflow: 'guided',
  eligibility: [
    'You rented a home in California and paid a security deposit.',
    'You have moved out.',
    'You have not received a refund or an itemized statement.',
  ],
  exceptions: [
    'A landlord may deduct unpaid rent, repairs for damage beyond normal wear and tear, and cleaning needed to make the home as clean as when you moved in. Replacing furniture or other items can be deducted only if your rental agreement allows it.',
    'If repairs cannot be finished within 21 days, the landlord can send a good faith estimate first, then the final paperwork within 14 days after the work is done.',
  ],
  sources: [
    {
      id: 'oag-deadline',
      title: 'California Attorney General: Landlord-Tenant Issues',
      citation: 'Cal. Civ. Code § 1950.5',
      url: 'https://oag.ca.gov/tenants',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'Within 21 days of the tenant moving out, the landlord must return the security deposit',
    },
    {
      id: 'courts-letter',
      title: 'California Courts: Guide to security deposits',
      citation: 'Cal. Civ. Code § 1950.5',
      url: COURTS_GUIDE,
      jurisdiction: 'CA',
      ...checked,
      quote:
        'they can write a letter asking the landlord to return the security deposit',
    },
    {
      id: 'oag-bad-faith',
      title: 'California Attorney General: Know Your Rights, Security Deposits',
      citation: 'Cal. Civ. Code § 1950.5',
      url: 'https://oag.ca.gov/system/files/media/Know-Your-Rights-Security-Deposits-English.pdf',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'If the landlord acted in bad faith, courts can award the tenant his or her actual loss plus up to twice the amount of the deposit.',
    },
    {
      id: 'sf-photos',
      title: 'San Francisco Rent Board: Security deposit photograph rules',
      citation: 'Assembly Bill 2801 (2024)',
      url: 'https://www.sf.gov/upcoming-changes-to-security-deposit-laws-photograph-requirements',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'Beginning April 1, 2025, landlords must take photographs of the unit',
    },
  ],
  questions: [
    { id: 'tenantName', label: 'Your name', type: 'text', required: true },
    {
      id: 'landlordName',
      label: 'Landlord or property manager name',
      type: 'text',
    },
    {
      id: 'unitAddress',
      label: 'Address you moved out of',
      type: 'text',
      required: true,
    },
    {
      id: 'moveOutDate',
      label: 'Date you moved out and returned the keys',
      type: 'date',
      required: true,
      affectsEligibility: true,
    },
    {
      id: 'depositAmount',
      label: 'Deposit amount',
      helpText:
        'The total you paid, including any pet, cleaning or damage deposit.',
      type: 'number',
      required: true,
    },
    {
      id: 'receivedAnything',
      label: 'Have you received any refund or itemized statement?',
      helpText:
        'Check your mail, email and bank account, and mail sent to your old address.',
      type: 'boolean',
      allowUnsure: true,
      affectsEligibility: true,
    },
  ],
  eligibilityRules: [
    {
      // 'exception' also stops the engine from drafting a "not received" letter.
      conditions: [
        { questionId: 'receivedAnything', operator: 'eq', value: true },
      ],
      outcome: 'exception',
      explanation:
        'Your landlord has sent you something, so this guide for deposits with no response does not fit. You can still question deductions you disagree with, or a refund that came late or is incomplete.',
    },
    {
      conditions: [
        { questionId: 'moveOutDate', operator: 'daysSinceGt', value: 21 },
        { questionId: 'receivedAnything', operator: 'eq', value: false },
      ],
      outcome: 'possible',
      explanation:
        'More than 21 days have passed since you moved out and you have received nothing, so the deadline appears to have passed. You can ask for your deposit in writing now.',
      landlordDeadline: 'Deadline to return your deposit',
    },
    {
      conditions: [
        { questionId: 'moveOutDate', operator: 'daysSinceLte', value: 21 },
        { questionId: 'receivedAnything', operator: 'eq', value: false },
      ],
      outcome: 'possible',
      explanation:
        'The 21-day deadline has not passed yet. Your landlord still has time to return your deposit or send an itemized statement. You can send a friendly reminder now.',
      landlordDeadline: 'Deadline to return your deposit',
    },
  ],
  actionSteps: [
    {
      title: 'Gather your records',
      description:
        'Collect the items in the checklist below. Landlords must now take photos when they deduct for repairs or cleaning, so you can ask for those too.',
      sourceIds: ['sf-photos'],
    },
    {
      title: 'Check whether anything has arrived',
      description:
        'Look through your mail, email and bank account, and ask about mail at your old address. Then update your answer here.',
      sourceIds: ['oag-deadline'],
      when: [{ questionId: 'receivedAnything', operator: 'unanswered' }],
    },
    {
      title: 'Wait for the 21-day deadline',
      description:
        'Your landlord has 21 days after you move out. Until then, make sure they have your new mailing address. The letter below works as a reminder.',
      sourceIds: ['oag-deadline'],
      when: [
        { questionId: 'moveOutDate', operator: 'daysSinceLte', value: 21 },
        { questionId: 'receivedAnything', operator: 'eq', value: false },
      ],
    },
    {
      title: 'Send a written request',
      description:
        'Send the letter below and keep a copy, with proof of the date you sent it.',
      sourceIds: ['oag-deadline', 'courts-letter'],
      when: [
        { questionId: 'moveOutDate', operator: 'daysSinceGt', value: 21 },
        { questionId: 'receivedAnything', operator: 'eq', value: false },
      ],
    },
    {
      title: 'Check what you received',
      description:
        'Compare the refund and any deductions with your records. If you disagree, write to your landlord, explain why and keep a copy.',
      sourceIds: ['courts-letter'],
      when: [{ questionId: 'receivedAnything', operator: 'eq', value: true }],
    },
    {
      title: 'If you cannot agree, consider small claims court',
      description:
        'You can ask the court for the deposit. If the judge finds the landlord kept it in bad faith, the court may also award up to twice the deposit. That is up to the judge and is not automatic.',
      sourceIds: ['oag-bad-faith'],
      when: [{ questionId: 'moveOutDate', operator: 'daysSinceGt', value: 21 }],
    },
  ],
  evidenceChecklist: [
    'Lease or rental agreement',
    'Proof you paid the deposit (receipt, canceled check or bank record)',
    'Proof of your move-out date, such as a notice or key return message',
    'Move-in and move-out photos or videos',
    'Messages with your landlord about the deposit',
    'Any refund, itemized statement, receipts or photos from your landlord',
  ],
  letterTemplate: [
    '{{today}}',
    '',
    'Dear {{landlordName}},',
    '',
    'I am writing about the security deposit for {{unitAddress}}. I moved out on {{moveOutDate}}. My deposit was {{depositAmount}}.',
    '',
    'Under California Civil Code section 1950.5, a landlord has 21 days after a tenant moves out to return the deposit, or to send an itemized statement of any deductions and return the rest.',
    '',
    'Please send the deposit, or the statement and remaining balance, within that time. If the 21 days have already passed, please send it as soon as possible. If you have already sent it, please let me know when and where.',
    '',
    'Please mail it to me at: [your current mailing address]',
    '',
    'Thank you,',
    '{{tenantName}}',
  ].join('\n'),
  escalationResources: [
    {
      title: 'San Francisco Small Claims Court',
      description:
        'Local court information for filing a claim without a lawyer.',
      url: 'https://sf.courts.ca.gov/divisions/small-claims',
    },
    {
      title: 'California Courts small claims guide',
      description: 'Step-by-step help with starting a small claims case.',
      url: 'https://selfhelp.courts.ca.gov/small-claims-california',
    },
    {
      title: 'San Francisco Rent Board counselors',
      description:
        'Free counseling on Rent Ordinance topics at 415-252-4600. They cannot give legal advice.',
      url: 'https://www.sf.gov/speak-rent-board-counselor',
    },
  ],
};

export const depositIssues: TenantIssue[] = [depositNotReturned];
