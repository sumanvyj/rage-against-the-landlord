// Workflows 1 (Civ. Code §1950.5 deposit return) and 3 (SF Admin. Code
// Chapter 49 deposit interest). Owned by the legal catalog workstream (B1).
//
// Every source stays 'ai-only' until a human opens the URL and matches the
// quote. Statute quotes were copied from leginfo / amlegal in a browser on the
// checkedOn date; agency quotes come from CA AG, CA Courts and SF Rent Board.

import type { LegalSource, TenantIssue } from '../types.ts';
import { agTenantsResource, pageSource } from './sources.ts';

const CHECKED_ON = '2026-12-03';

const CIV_1950_5_URL =
  'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5';

const civ1950_5 = (
  id: string,
  subdivision: string,
  quote: string,
): LegalSource => ({
  id,
  title: 'California Civil Code § 1950.5 (security deposits)',
  citation: `Cal. Civ. Code § 1950.5${subdivision}`,
  url: CIV_1950_5_URL,
  jurisdiction: 'CA',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote,
});

const civDeadline = civ1950_5(
  'civ-1950.5-h1',
  '(h)(1)',
  'No later than 21 calendar days after the tenant has vacated the premises',
);

const civWearAndTear = civ1950_5(
  'civ-1950.5-e2',
  '(e)(2)(A)',
  'The landlord shall not assert a claim against the tenant or the security for damages to the premises or any defective conditions that preexisted the tenancy, for ordinary wear and tear or the effects thereof',
);

const civReceipts = civ1950_5(
  'civ-1950.5-h5',
  '(h)(5)',
  'the landlord shall comply with paragraphs (2) and (3) when a tenant makes a request for documentation within 14 calendar days after receiving the itemized statement',
);

const civPhotos = civ1950_5(
  'civ-1950.5-h2d',
  '(h)(2)(D)',
  'If a deduction is made for repairs or cleanings allowed by this section, the landlord shall provide photographs taken pursuant to subdivision (g)',
);

const civMailingAddress = civ1950_5(
  'civ-1950.5-h6',
  '(h)(6)',
  'Any mailings to the tenant pursuant to this subdivision shall be sent to the address provided by the tenant.',
);

const civBadFaith = civ1950_5(
  'civ-1950.5-m',
  '(m)',
  'may subject the landlord or the landlord’s successors in interest to statutory damages of up to twice the amount of the security, in addition to actual damages',
);

const civProof = civ1950_5(
  'civ-1950.5-p',
  '(p)',
  'Proof of the existence of and the amount of a security deposit may be established by any credible evidence',
);

const civSmallClaims = civ1950_5(
  'civ-1950.5-o',
  '(o)',
  'An action under this section may be maintained in small claims court',
);

const oagTenants: LegalSource = {
  id: 'oag-tenants-deposits',
  title: 'California Attorney General: Tenants’ Rights (Security Deposits)',
  citation: 'Cal. Civ. Code § 1950.5 (as summarized by the Attorney General)',
  url: 'https://oag.ca.gov/tenants',
  jurisdiction: 'CA',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote:
    'Within 21 days of the tenant moving out, the landlord must return the security deposit',
};

const oagWearAndTear: LegalSource = {
  id: 'oag-tenants-wear-and-tear',
  title: 'California Attorney General: Tenants’ Rights (Security Deposits)',
  citation: 'Cal. Civ. Code § 1950.5 (as summarized by the Attorney General)',
  url: 'https://oag.ca.gov/tenants',
  jurisdiction: 'CA',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote: 'repair of damage caused by the tenant beyond normal wear and tear',
};

const courtsSmallClaims: LegalSource = {
  id: 'courts-small-claims',
  title: 'California Courts Self-Help: Small claims in California',
  citation: 'California Courts Self-Help Guide',
  url: 'https://selfhelp.courts.ca.gov/small-claims-california',
  jurisdiction: 'CA',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote:
    'Generally, you can only sue for up to $12,500 in small claims court (or up to $6,250 if you’re a business).',
};

const smallClaimsResource = {
  title: 'California Courts: Small claims',
  description:
    'How small claims court works in California, including filing fees and how to collect if you win.',
  url: 'https://selfhelp.courts.ca.gov/small-claims-california',
};

const depositNotReturned: TenantIssue = {
  id: 'deposit-not-returned',
  category: 'deposits',
  jurisdiction: 'CA',
  title: 'My landlord kept my security deposit',
  shortDescription:
    'You moved out and haven’t received your deposit back or an itemized statement.',
  summary:
    'In California, no later than 21 calendar days after you move out, your landlord must return your security deposit along with an itemized statement of any deductions. Deductions are limited: a landlord can charge for damage beyond ordinary wear and tear, unpaid rent and necessary cleaning, but not for ordinary wear and tear itself. For deductions over $125, the landlord must include receipts or invoices, and photos where required. If the deadline passes and you have received nothing, you can ask in writing for your deposit, and if that fails you can bring a claim in small claims court. If a court finds the deposit was kept in bad faith, it may award up to twice the deposit in addition to actual damages.',
  keywords: [
    'security deposit',
    'deposit',
    'refund',
    'move out',
    'moved out',
    'itemized statement',
    'deductions',
    'kept my deposit',
    '21 days',
    'small claims',
  ],
  workflow: 'guided',
  eligibility: [
    'You paid a security deposit for a residential rental in California.',
    'You have moved out.',
    'More than 21 calendar days have passed since you moved out, and you have not received your deposit or an itemized statement of deductions.',
  ],
  exceptions: [
    'If 21 calendar days or fewer have passed since you moved out, your landlord may still be within the deadline.',
    'A landlord may deduct unpaid rent, damage beyond ordinary wear and tear, and cleaning needed to return the unit to its move-in condition, as long as the deductions are itemized.',
    'Receipts and invoices are not required when deductions for repairs and cleaning total $125 or less, unless you ask for them within 14 days of receiving the statement.',
  ],
  sources: [
    civDeadline,
    civWearAndTear,
    civReceipts,
    civPhotos,
    civMailingAddress,
    civBadFaith,
    civProof,
    civSmallClaims,
    oagTenants,
    oagWearAndTear,
    courtsSmallClaims,
  ],
  questions: [
    { id: 'tenantName', label: 'Your full name', type: 'text', required: true },
    {
      id: 'landlordName',
      label: 'Landlord or property manager name',
      type: 'text',
    },
    {
      id: 'unitAddress',
      label: 'Address of the unit you rented',
      type: 'text',
      required: true,
    },
    {
      id: 'moveOutDate',
      label: 'Date you moved out and returned the keys',
      helpText: 'The 21-day deadline is counted from when you moved out.',
      type: 'date',
      required: true,
      affectsEligibility: true,
    },
    {
      id: 'depositAmount',
      label: 'Security deposit amount',
      helpText: 'The total deposit you paid at move-in, in dollars.',
      type: 'number',
    },
    {
      id: 'receivedSoFar',
      label: 'What have you received from your landlord since moving out?',
      type: 'select',
      options: [
        { label: 'Nothing: no refund and no statement', value: 'nothing' },
        {
          label: 'A partial refund with no itemized statement',
          value: 'partial-no-statement',
        },
        {
          label: 'An itemized statement of deductions (with or without money)',
          value: 'itemized-statement',
        },
        { label: 'My full deposit', value: 'full-refund' },
      ],
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'forwardingAddress',
      label: 'Your current mailing address',
      helpText: 'Where you want the deposit or statement sent.',
      type: 'text',
    },
  ],
  eligibilityRules: [
    {
      conditions: [
        { questionId: 'receivedSoFar', operator: 'eq', value: 'full-refund' },
      ],
      outcome: 'exception',
      explanation:
        'You said you received your full deposit back, so there is nothing left to request.',
    },
    {
      conditions: [
        { questionId: 'moveOutDate', operator: 'daysSinceLte', value: 21 },
      ],
      outcome: 'uncertain',
      explanation:
        'It has been 21 days or fewer since you moved out, so your landlord may still be within the deadline.',
      landlordDeadline: 'Deadline to return your deposit',
    },
    {
      conditions: [
        { questionId: 'moveOutDate', operator: 'daysSinceGt', value: 21 },
        { questionId: 'receivedSoFar', operator: 'eq', value: 'nothing' },
      ],
      outcome: 'possible',
      explanation:
        'More than 21 days have passed since you moved out and you have received neither your deposit nor an itemized statement.',
      landlordDeadline: 'Deadline to return your deposit',
    },
    {
      conditions: [
        { questionId: 'moveOutDate', operator: 'daysSinceGt', value: 21 },
        {
          questionId: 'receivedSoFar',
          operator: 'eq',
          value: 'partial-no-statement',
        },
      ],
      outcome: 'possible',
      explanation:
        'More than 21 days have passed and part of your deposit was kept without an itemized statement.',
      landlordDeadline: 'Deadline to return your deposit',
    },
    {
      conditions: [
        {
          questionId: 'receivedSoFar',
          operator: 'eq',
          value: 'itemized-statement',
        },
      ],
      outcome: 'uncertain',
      explanation:
        'You received an itemized statement. Review each deduction: a landlord cannot charge for ordinary wear and tear.',
    },
  ],
  actionSteps: [
    {
      title: 'Gather your records',
      description:
        'Collect your lease, proof of the deposit you paid, move-in and move-out photos, and any messages with your landlord about moving out. A lease, receipt, canceled check or other credible evidence can prove the deposit.',
      sourceIds: ['civ-1950.5-p'],
    },
    {
      title: 'Wait for the 21-day deadline',
      description:
        'Your landlord has until 21 calendar days after you moved out to return the deposit and send an itemized statement. Give them your current mailing address in writing: mailings go to the address you provide, or to the unit you left if you provide none.',
      sourceIds: ['civ-1950.5-h1', 'civ-1950.5-h6'],
      when: [
        { questionId: 'moveOutDate', operator: 'daysSinceLte', value: 21 },
      ],
    },
    {
      title: 'Send a written request',
      description:
        'Send the letter below asking for your deposit or an itemized statement. Keep a copy and note the date you sent it. The 14-day response date in the letter is a suggestion, not a legal deadline.',
      sourceIds: ['civ-1950.5-h1', 'civ-1950.5-h6'],
      when: [
        { questionId: 'moveOutDate', operator: 'daysSinceGt', value: 21 },
        { questionId: 'receivedSoFar', operator: 'neq', value: 'full-refund' },
        {
          questionId: 'receivedSoFar',
          operator: 'neq',
          value: 'itemized-statement',
        },
      ],
    },
    {
      title: 'Check each deduction',
      description:
        'Compare each deduction with your move-in and move-out photos. Ordinary wear and tear, and damage that existed before you moved in, cannot be deducted.',
      sourceIds: ['civ-1950.5-e2'],
      when: [
        {
          questionId: 'receivedSoFar',
          operator: 'eq',
          value: 'itemized-statement',
        },
      ],
    },
    {
      title: 'Ask for receipts and photos',
      description:
        'If you request documentation within 14 calendar days after receiving the itemized statement, the landlord must send copies of the bills, invoices or receipts for repairs and cleaning, and the photos required for those deductions, within 14 calendar days of your request.',
      sourceIds: ['civ-1950.5-h5', 'civ-1950.5-h2d'],
      when: [
        {
          questionId: 'receivedSoFar',
          operator: 'eq',
          value: 'itemized-statement',
        },
      ],
    },
    {
      title: 'Consider small claims court',
      description:
        'If your landlord does not respond, a deposit claim may be brought in small claims court. Individuals can generally sue for up to $12,500 there. If the court finds the landlord kept the deposit in bad faith, it may award up to twice the deposit in addition to actual damages.',
      sourceIds: ['civ-1950.5-o', 'courts-small-claims', 'civ-1950.5-m'],
      when: [
        { questionId: 'moveOutDate', operator: 'daysSinceGt', value: 21 },
        { questionId: 'receivedSoFar', operator: 'neq', value: 'full-refund' },
      ],
    },
  ],
  evidenceChecklist: [
    'Your lease or rental agreement',
    'Proof of the deposit you paid (canceled check, receipt, bank record, or lease clause)',
    'Your own photos or video of the unit at move-in and move-out',
    'Proof of your move-out date (key return, messages, moving receipts)',
    'Proof you gave the landlord your new mailing address',
    'Any itemized statement, receipts, landlord photos or partial refund you received',
    'Copies of every letter or message you send your landlord, with dates',
  ],
  letterTemplate: [
    '{{today}}',
    '',
    'To: {{landlordName}}',
    'Re: Security deposit for {{unitAddress}}',
    '',
    'Dear {{landlordName}},',
    '',
    'I moved out of {{unitAddress}} and returned the keys on {{moveOutDate}}. I paid a security deposit of {{depositAmount}}.',
    '',
    'California Civil Code section 1950.5(h) requires a landlord, no later than 21 calendar days after the tenant has vacated, to return any remaining security deposit and provide an itemized statement of any deductions. As of today I have not received my full deposit or an itemized statement.',
    '',
    'Please send my deposit, or an itemized statement of any deductions with the remaining balance, to this address:',
    '',
    '{{forwardingAddress}}',
    '',
    'I would appreciate a response within 14 days of this letter. If I do not hear from you, I may pursue the matter in small claims court.',
    '',
    'Sincerely,',
    '{{tenantName}}',
  ].join('\n'),
  escalationResources: [smallClaimsResource],
};

// --- Chapter 49: interest on security deposits (SF) ---

const sfDepositsPage = 'https://www.sf.gov/reports--security-deposits/';

const CH49_URL =
  'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49507';

const ch49 = (id: string, section: string, quote: string): LegalSource => ({
  id,
  title:
    'S.F. Administrative Code Chapter 49 (Security Deposits for Residential Rental Property)',
  citation: `S.F. Admin. Code § ${section}`,
  url: CH49_URL,
  jurisdiction: 'SF',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote,
});

const ch49Statute = ch49(
  'sf-admin-49.2a',
  '49.2(a)',
  'shall pay simple interest on all security deposits held for at least one year for his/her tenants; provided, however, that this requirement shall not apply where the rent is assisted or subsidized by any government unit, agency or authority.',
);

const ch49Annual = ch49(
  'sf-admin-49.2b',
  '49.2(b)',
  "a credit against the tenant's rent. The landlord shall choose between these two methods of payment.",
);

const ch49Vacate = ch49(
  'sf-admin-49.2c',
  '49.2(c)',
  'shall be entitled to a direct pro-rata payment of any unpaid accrued interest no later than two weeks after the tenant has vacated the premises',
);

const ch49Waiver = ch49(
  'sf-admin-49.4',
  '49.4',
  'Any waiver by a tenant of rights under this Chapter shall be void as contrary to public policy.',
);

const ch49FeeDeduction: LegalSource = {
  id: 'sf-rentboard-deposit-interest-fee',
  title: 'SF Rent Board: Security Deposits',
  citation: 'S.F. Admin. Code § 49.2(e) (as summarized by the SF Rent Board)',
  url: 'https://www.sf.gov/reports--security-deposits/',
  jurisdiction: 'SF',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote:
    'If a unit is covered by the Rent Ordinance and subject to the annual Rent Board fee, the landlord is allowed to deduct 50% of the annual Rent Board fee from the security deposit interest payment due to the tenant each year.',
};

const ch49Duty: LegalSource = {
  id: 'sf-rentboard-deposit-interest',
  title: 'SF Rent Board: Security Deposits',
  citation: 'S.F. Admin. Code ch. 49 (as summarized by the SF Rent Board)',
  url: sfDepositsPage,
  jurisdiction: 'SF',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote:
    'requires landlords to pay interest annually on deposits held over one year, regardless of what the deposit is called.',
};

const ch49Subsidized: LegalSource = {
  id: 'sf-rentboard-deposit-interest-subsidized',
  title: 'SF Rent Board: Security Deposits',
  citation: 'S.F. Admin. Code ch. 49 (as summarized by the SF Rent Board)',
  url: sfDepositsPage,
  jurisdiction: 'SF',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote:
    'where the rent for the unit is assisted or subsidized by a government agency',
};

const ch49MoveOut: LegalSource = {
  id: 'sf-rentboard-deposit-interest-move-out',
  title: 'SF Rent Board: Security Deposits',
  citation: 'S.F. Admin. Code ch. 49 (as summarized by the SF Rent Board)',
  url: sfDepositsPage,
  jurisdiction: 'SF',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote:
    'Security Deposit interest must be paid within two weeks of the date the tenant vacates.',
};

const ch49SmallClaims: LegalSource = {
  id: 'sf-rentboard-deposit-interest-disputes',
  title: 'SF Rent Board: Security Deposits',
  citation: 'S.F. Admin. Code ch. 49 (as summarized by the SF Rent Board)',
  url: sfDepositsPage,
  jurisdiction: 'SF',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote:
    'Generally, disputes concerning security deposits or security deposit interest issues are decided in Small Claims Court.',
};

const depositInterestUnpaid: TenantIssue = {
  id: 'deposit-interest-unpaid',
  category: 'deposits',
  jurisdiction: 'SF',
  title: 'My landlord never paid interest on my deposit',
  shortDescription:
    'San Francisco landlords must pay yearly interest on deposits held for at least a year.',
  summary:
    'In San Francisco, landlords must pay simple interest on security deposits they have held for at least one year, every year on the anniversary of when they received the deposit, either as a payment or as a credit against rent. This applies to almost every rental unit in the city, including units that are not rent-controlled. The exception is housing where the rent is assisted or subsidized by a government agency. The Rent Board sets the interest rate each year (4.2% for March 2026 through February 2027), and the amount is often small. For rent-controlled units, landlords may deduct 50% of the annual Rent Board fee from the payment. If you move out, unpaid interest is due within two weeks. A lease clause giving up these rights is void. Disputes generally go to small claims court, not the Rent Board.',
  keywords: [
    'deposit interest',
    'security deposit interest',
    'interest',
    'chapter 49',
    'annual interest',
    'rent credit',
    'deposit',
  ],
  workflow: 'guided',
  eligibility: [
    'You rent in San Francisco.',
    'Your landlord has held your security deposit for at least one year.',
    'Your rent is not assisted or subsidized by a government agency.',
  ],
  exceptions: [
    'Units where the rent is assisted or subsidized by a government agency (for example, Section 8) are exempt.',
    'No interest is due if the deposit has been held for less than one year.',
    'If your unit is covered by the Rent Ordinance and subject to the annual Rent Board fee, your landlord may deduct 50% of that fee from the interest payment.',
  ],
  sources: [
    ch49Statute,
    ch49Annual,
    ch49Vacate,
    ch49Waiver,
    ch49FeeDeduction,
    ch49Duty,
    ch49Subsidized,
    ch49MoveOut,
    ch49SmallClaims,
  ],
  questions: [
    { id: 'tenantName', label: 'Your full name', type: 'text', required: true },
    {
      id: 'landlordName',
      label: 'Landlord or property manager name',
      type: 'text',
    },
    {
      id: 'unitAddress',
      label: 'Address of your San Francisco unit',
      type: 'text',
      required: true,
    },
    {
      id: 'depositDate',
      label: 'Date your landlord received your security deposit',
      helpText:
        'Usually your move-in or lease signing date. Interest is due every year on this date.',
      type: 'date',
      required: true,
      affectsEligibility: true,
    },
    {
      id: 'depositAmount',
      label: 'Security deposit amount',
      type: 'number',
    },
    {
      id: 'subsidized',
      label:
        'Is your rent assisted or subsidized by a government agency (for example, Section 8)?',
      type: 'boolean',
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'interestReceived',
      label:
        'Have you received deposit interest (as a payment or rent credit)?',
      type: 'select',
      options: [
        { label: 'Never', value: 'never' },
        { label: 'Some years, but not every year', value: 'some-years' },
        { label: 'Every year', value: 'every-year' },
      ],
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'tenancyStatus',
      label: 'Do you still live there?',
      type: 'select',
      options: [
        { label: 'Yes, I still live there', value: 'current' },
        { label: 'No, I have moved out', value: 'moved-out' },
      ],
    },
  ],
  eligibilityRules: [
    {
      conditions: [{ questionId: 'subsidized', operator: 'eq', value: true }],
      outcome: 'exception',
      explanation:
        'Deposit interest rules do not apply where the rent is assisted or subsidized by a government agency.',
    },
    {
      conditions: [
        { questionId: 'depositDate', operator: 'daysSinceLte', value: 364 },
      ],
      outcome: 'exception',
      explanation:
        'Your landlord has held the deposit for less than one year, so no interest is due yet.',
    },
    {
      conditions: [
        { questionId: 'interestReceived', operator: 'eq', value: 'every-year' },
      ],
      outcome: 'uncertain',
      explanation:
        'You said you have received interest every year. You can still ask for an accounting to check the amounts.',
    },
    {
      conditions: [
        { questionId: 'subsidized', operator: 'eq', value: false },
        { questionId: 'depositDate', operator: 'daysSinceGt', value: 364 },
        {
          questionId: 'interestReceived',
          operator: 'neq',
          value: 'every-year',
        },
      ],
      outcome: 'possible',
      explanation:
        'Your landlord has held your deposit for at least a year, your rent is not government-subsidized, and you have not received interest every year.',
    },
  ],
  actionSteps: [
    {
      title: 'Find your deposit records',
      description:
        'Find your lease and proof of the deposit amount and the date your landlord received it. Check your rent records for any interest payments or rent credits.',
      sourceIds: ['sf-admin-49.2a', 'sf-admin-49.2b'],
    },
    {
      title: 'Ask for an accounting',
      description:
        'Send the letter below asking your landlord for an accounting of the interest owed on your deposit and payment of any unpaid interest. The Rent Board publishes each year’s rate; the letter does not name a dollar amount.',
      sourceIds: ['sf-admin-49.2a', 'sf-rentboard-deposit-interest-fee'],
      when: [
        { questionId: 'depositDate', operator: 'daysSinceGt', value: 364 },
        {
          questionId: 'interestReceived',
          operator: 'neq',
          value: 'every-year',
        },
      ],
    },
    {
      title: 'If you have moved out',
      description:
        'Interest for the final partial year must be paid within two weeks of the date you moved out.',
      sourceIds: ['sf-admin-49.2c'],
      when: [
        { questionId: 'tenancyStatus', operator: 'eq', value: 'moved-out' },
      ],
    },
    {
      title: 'Consider small claims court',
      description:
        'If your landlord does not pay, deposit interest disputes are generally decided in small claims court. The Rent Board does not decide these disputes.',
      sourceIds: ['sf-rentboard-deposit-interest-disputes'],
      when: [
        { questionId: 'depositDate', operator: 'daysSinceGt', value: 364 },
      ],
    },
  ],
  evidenceChecklist: [
    'Your lease showing the deposit amount',
    'Proof of the date your landlord received the deposit',
    'Rent receipts or bank records showing any interest payments or rent credits',
    'Copies of any letters you send your landlord, with dates',
  ],
  letterTemplate: [
    '{{today}}',
    '',
    'To: {{landlordName}}',
    'Re: Interest on security deposit for {{unitAddress}}',
    '',
    'Dear {{landlordName}},',
    '',
    'I paid a security deposit of {{depositAmount}} for {{unitAddress}}, which you received on {{depositDate}}.',
    '',
    'San Francisco Administrative Code section 49.2 requires landlords to pay simple interest each year on security deposits held for at least one year, at the rate set annually by the San Francisco Rent Board, as a direct payment or a credit against rent. To my knowledge I have not received all of the interest owed on my deposit.',
    '',
    'Please send me a written accounting of the interest owed on my deposit for each year you have held it, the payments or rent credits you have already made, and any deduction you have taken, and pay any unpaid interest.',
    '',
    'I would appreciate a response within 14 days of this letter.',
    '',
    'Sincerely,',
    '{{tenantName}}',
  ].join('\n'),
  escalationResources: [
    {
      title: 'SF Rent Board: Security Deposits',
      description:
        'Current and past deposit interest rates, how interest is calculated, and when it is due.',
      url: sfDepositsPage,
    },
    smallClaimsResource,
  ],
};

// --- Informational deposit issues (all from Civ. Code §1950.5) ---

const civSecurityDefinition = civ1950_5(
  'civ-1950.5-b',
  '(b)',
  '“security” means any payment, fee, deposit, or charge',
);

const civNonrefundable = civ1950_5(
  'civ-1950.5-n',
  '(n)',
  'A lease or rental agreement shall not contain a provision characterizing any security as “nonrefundable.”',
);

const civCarpet = civ1950_5(
  'civ-1950.5-e2c',
  '(e)(2)(C)',
  'The landlord shall not require a tenant to pay for, or assert a claim against the tenant or the security for, professional carpet cleaning or other professional cleaning services, unless reasonably necessary to return the premises to the condition it was in at the inception of tenancy, exclusive of ordinary wear and tear.',
);

const civInspection = civ1950_5(
  'civ-1950.5-f1',
  '(f)(1)',
  'the landlord shall notify the tenant in writing of the tenant’s option to request an initial inspection and of the tenant’s right to be present at the inspection.',
);

const civInspectionTiming = civ1950_5(
  'civ-1950.5-f1-timing',
  '(f)(1)',
  'At a reasonable time, but no earlier than two weeks before the termination or the end of lease date, the landlord, or an agent of the landlord, shall, upon the request of the tenant, make an initial inspection of the premises',
);

const civInspectionStatement = civ1950_5(
  'civ-1950.5-f2',
  '(f)(2)',
  'Based on the inspection, the landlord shall give the tenant an itemized statement specifying repairs or cleanings that are proposed to be the basis of any deductions from the security',
);

const civInspectionLimit = civ1950_5(
  'civ-1950.5-f4',
  '(f)(4)',
  'the landlord shall not use the security for deductions for repairs or cleanings that are not identified in the itemized statement described in paragraph (2).',
);

const agDepositNames = pageSource(
  'oag-deposit-names',
  'CA',
  'https://oag.ca.gov/tenants',
  'California Attorney General: Tenants’ Rights',
  'Cal. Civ. Code § 1950.5 (as summarized by the Attorney General)',
  'A security deposit, which some landlords call a “pet deposit,” “move-in fee,” “cleaning fee,” “damage deposit,” or other term, is money that a landlord can hold during a tenancy.',
);

const nonrefundableDeposit: TenantIssue = {
  id: 'deposit-nonrefundable',
  category: 'deposits',
  jurisdiction: 'CA',
  title: 'My lease says part of my deposit is “nonrefundable”',
  shortDescription:
    'California leases can’t call any security deposit or fee “nonrefundable.”',
  summary:
    'In California, a lease or rental agreement cannot call any part of a security deposit “nonrefundable.” Security includes any payment, fee or charge collected at the start of the tenancy to cover things like unpaid rent, damage or cleaning, no matter what it is called. After you move out, those amounts can only be kept for allowed purposes, with an itemized statement.',
  keywords: [
    'nonrefundable',
    'non-refundable',
    'cleaning fee',
    'pet deposit',
    'move-in fee',
    'deposit',
  ],
  workflow: 'information',
  eligibility: [
    'You rent a home in California and paid a deposit or fee at the start of your tenancy.',
  ],
  exceptions: [
    'A landlord can still keep amounts reasonably necessary for unpaid rent, damage beyond ordinary wear and tear, or cleaning, as long as they are itemized.',
  ],
  sources: [
    civNonrefundable,
    civSecurityDefinition,
    agDepositNames,
    civDeadline,
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Know that the clause doesn’t hold',
      description:
        'A lease cannot label any security as nonrefundable. That includes fees collected at move-in that work as security, such as cleaning fees or pet deposits.',
      sourceIds: ['civ-1950.5-n', 'oag-deposit-names'],
    },
    {
      title: 'Expect an itemized statement when you move out',
      description:
        'No later than 21 calendar days after you move out, your landlord must return what’s left and itemize anything kept.',
      sourceIds: ['civ-1950.5-h1'],
    },
  ],
  evidenceChecklist: [
    'Your lease showing the “nonrefundable” clause',
    'Receipts for every fee and deposit you paid at move-in',
  ],
  escalationResources: [agTenantsResource, smallClaimsResource],
};

const deductionsWearAndTear: TenantIssue = {
  id: 'deposit-unfair-deductions',
  category: 'deposits',
  jurisdiction: 'CA',
  title: 'My landlord took money from my deposit for normal wear and tear',
  shortDescription:
    'Landlords can’t charge your deposit for ordinary wear and tear or problems that were there before you moved in.',
  summary:
    'A landlord may use a security deposit only for unpaid rent, damage beyond ordinary wear and tear, cleaning needed to return the unit to how clean it was when you moved in, and certain items covered by your lease. They cannot charge for ordinary wear and tear, for damage that existed before your tenancy, or for professional carpet or other cleaning unless it is reasonably necessary. Deductions must be itemized, and you can ask for receipts and photos within 14 days of getting the statement. If a court finds a deposit was kept in bad faith, it may award up to twice the deposit in addition to actual damages.',
  keywords: [
    'wear and tear',
    'deductions',
    'carpet cleaning',
    'painting',
    'cleaning fee',
    'deposit deductions',
    'damage',
  ],
  workflow: 'information',
  eligibility: [
    'You moved out of a California rental and received an itemized statement of deductions.',
  ],
  exceptions: [
    'Landlords can deduct for damage beyond ordinary wear and tear caused by you or your guests, and for cleaning needed to return the unit to its move-in level of cleanliness.',
    'Receipts are not required when repair and cleaning deductions total $125 or less, unless you ask for them within 14 days.',
  ],
  sources: [
    civWearAndTear,
    civCarpet,
    civReceipts,
    civPhotos,
    civBadFaith,
    civSmallClaims,
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Go through each deduction',
      description:
        'Mark any charge for ordinary wear and tear (for example, light scuffs or worn carpet from normal use) or for problems that existed when you moved in. Those can’t be deducted.',
      sourceIds: ['civ-1950.5-e2'],
    },
    {
      title: 'Question professional cleaning charges',
      description:
        'Professional carpet or other cleaning can only be charged if it’s reasonably necessary to return the unit to its move-in condition, not counting ordinary wear and tear.',
      sourceIds: ['civ-1950.5-e2c'],
    },
    {
      title: 'Ask for receipts and photos within 14 days',
      description:
        'Within 14 calendar days of receiving the statement, ask in writing for the bills, invoices or receipts and the photos for each deduction. The landlord must send them within 14 days of your request.',
      sourceIds: ['civ-1950.5-h5', 'civ-1950.5-h2d'],
    },
    {
      title: 'Dispute in writing, then consider small claims',
      description:
        'Write to your landlord listing the deductions you dispute and why. If you can’t resolve it, a deposit claim may be brought in small claims court, where a court may award up to twice the deposit for bad-faith retention.',
      sourceIds: ['civ-1950.5-o', 'civ-1950.5-m'],
    },
  ],
  evidenceChecklist: [
    'The itemized statement and any refund check',
    'Your move-in and move-out photos or video',
    'Any move-in checklist or inspection report',
    'Receipts and photos the landlord sends',
    'Copies of your written dispute, with dates',
  ],
  escalationResources: [smallClaimsResource, agTenantsResource],
};

const preMoveOutInspection: TenantIssue = {
  id: 'deposit-pre-move-out-inspection',
  category: 'deposits',
  jurisdiction: 'CA',
  title: 'I’m moving out and want to protect my deposit',
  shortDescription:
    'You can ask for an inspection before you move out, so you have a chance to fix problems first.',
  summary:
    'When you or your landlord give notice to end the tenancy, your landlord must tell you in writing that you can ask for an initial inspection and be present for it. If you ask, the inspection happens no earlier than two weeks before you move out. The landlord then gives you an itemized list of proposed repairs or cleaning, and you can fix those items before you leave. Generally, the landlord can’t later deduct for repairs or cleaning that weren’t on that list, unless they were hidden by your belongings or happened after the inspection.',
  keywords: [
    'move out',
    'moving out',
    'inspection',
    'pre-move-out',
    'walk-through',
    'walkthrough',
    'protect deposit',
  ],
  workflow: 'information',
  eligibility: [
    'You rent a home in California and you or your landlord have given notice to end the tenancy (or your lease is ending).',
  ],
  exceptions: [
    'The landlord can still deduct for items that were hidden by your belongings during the inspection, or for damage that happens after it.',
    'These inspection rules don’t apply to certain evictions for unpaid rent or lease violations.',
  ],
  sources: [
    civInspection,
    civInspectionTiming,
    civInspectionStatement,
    civInspectionLimit,
    civPhotos,
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Request an initial inspection in writing',
      description:
        'Ask your landlord for an initial inspection and say you want to be present. It can happen no earlier than two weeks before you move out.',
      sourceIds: ['civ-1950.5-f1', 'civ-1950.5-f1-timing'],
    },
    {
      title: 'Get the itemized list and fix what you can',
      description:
        'After the inspection the landlord must give you an itemized statement of proposed repairs or cleaning. You can fix those items before you move out to avoid deductions.',
      sourceIds: ['civ-1950.5-f2'],
    },
    {
      title: 'Keep the list',
      description:
        'Generally, the landlord can’t later deduct for repairs or cleaning that weren’t on that list.',
      sourceIds: ['civ-1950.5-f4'],
    },
    {
      title: 'Take your own photos',
      description:
        'Photograph or video every room when you return the keys. Landlords must also take photos before deducting for repairs or cleaning.',
      sourceIds: ['civ-1950.5-h2d'],
    },
  ],
  evidenceChecklist: [
    'Your written request for an initial inspection',
    'The landlord’s itemized list from the inspection',
    'Receipts for any repairs or cleaning you did',
    'Dated photos or video of every room at move-out',
    'Your forwarding address, given in writing',
  ],
  escalationResources: [agTenantsResource, smallClaimsResource],
};

export const depositIssues: TenantIssue[] = [
  depositNotReturned,
  depositInterestUnpaid,
  nonrefundableDeposit,
  deductionsWearAndTear,
  preMoveOutInspection,
];
