import type { LegalSource, TenantIssue } from '../types.ts';

const PETITION_PAGE =
  'https://www.sf.gov/request-rent-reduction-decreased-housing-services';
const DEFINITIONS = 'https://www.sf.gov/information--sec-372-definitions';

const checked: Pick<LegalSource, 'checkedOn' | 'verifiedBy'> = {
  checkedOn: '2026-12-03',
  verifiedBy: 'ai-only',
};

const serviceRemoved: TenantIssue = {
  id: 'housing-service-removed',
  category: 'housing-services',
  jurisdiction: 'SF',
  title: 'My landlord took away parking, laundry or storage',
  shortDescription:
    'You lost something that came with your home, and your rent did not go down to match.',
  summary:
    'In San Francisco, if your landlord takes away or greatly reduces a housing service without lowering your rent to match, you may be able to ask the Rent Board for a rent reduction. Some units are not covered.',
  keywords: [
    'parking',
    'garage',
    'laundry',
    'washer',
    'dryer',
    'storage',
    'amenity',
    'housing services',
    'decrease in services',
    'rent reduction',
    'taken away',
    'removed',
  ],
  workflow: 'guided',
  eligibility: [
    'You rent a rent-controlled home in San Francisco.',
    'Your landlord removed or greatly reduced a service that came with your home.',
    'Your rent was not lowered to match.',
  ],
  exceptions: [
    'Some units are not covered by the Rent Ordinance or its rent limits. The Rent Board says this petition is not available for most tenants in units built after June 13, 1979, or in affordable housing such as Section 8.',
    'Different rules apply if the service is removed for a short time for required earthquake work.',
  ],
  sources: [
    {
      id: 'rules-1010',
      title: 'San Francisco Rent Board: Rules and Regulations, Part X',
      citation: 'SF Rent Board Rules and Regulations § 10.10(a)',
      url: 'https://www.sf.gov/reports--august-2024--rent-board-rules-and-regulations-part-x-tenant-petition-arbitration',
      jurisdiction: 'SF',
      ...checked,
      quote:
        'A tenant may petition for a reduction of base rent where a landlord, without a corresponding reduction in rent, has (1) substantially decreased housing services',
    },
    {
      id: 'petition-coverage',
      title: 'San Francisco Rent Board: Who can file this petition',
      citation: 'SF Rent Board, Topic 352',
      url: PETITION_PAGE,
      jurisdiction: 'SF',
      ...checked,
      quote:
        'This petition is only available for tenants in a rent controlled unit.',
    },
    {
      id: 'petition-limits',
      title: 'San Francisco Rent Board: What the petition can do',
      citation: 'SF Rent Board, Topic 352',
      url: PETITION_PAGE,
      jurisdiction: 'SF',
      ...checked,
      quote:
        'The Rent Board has no authority to compel the landlord to restore the service, but can only order a rent reduction for the loss of the housing service.',
    },
    {
      id: 'petition-one-year',
      title: 'San Francisco Rent Board: One-year limit',
      citation: 'SF Rent Board, Topic 352',
      url: PETITION_PAGE,
      jurisdiction: 'SF',
      ...checked,
      quote:
        'Rent reductions are limited to the one-year period before the petition is filed',
    },
    {
      id: 'petition-free',
      title: 'San Francisco Rent Board: Tenant petitions',
      citation: 'SF Rent Board, Tenant petitions',
      url: 'https://www.sf.gov/information--tenant-petitions',
      jurisdiction: 'SF',
      ...checked,
      quote: 'There is no charge for filing the petition.',
    },
    {
      id: 'ordinance-offset',
      title: 'San Francisco Rent Ordinance: Definitions',
      citation: 'SF Admin. Code § 37.2(r)',
      url: DEFINITIONS,
      jurisdiction: 'SF',
      ...checked,
      quote:
        'Any severance, substantial reduction or removal of a housing service, even if permitted under Section 37.9(a), shall be offset by a corresponding reduction in rent.',
    },
    {
      id: 'ordinance-seismic',
      title: 'San Francisco Rent Ordinance: Earthquake work',
      citation: 'SF Admin. Code § 37.2(r)',
      url: DEFINITIONS,
      jurisdiction: 'SF',
      ...checked,
      quote:
        'tenants will not be entitled to a reduction in rent, but tenants shall be entitled to either compensation or a substitute housing service',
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
      label: 'Your address',
      type: 'text',
      required: true,
    },
    {
      id: 'serviceRemoved',
      label: 'What was taken away?',
      helpText: 'For example: garage parking space, shared laundry room.',
      type: 'text',
      required: true,
    },
    {
      id: 'dateRemoved',
      label: 'Date it was taken away',
      helpText: 'Your best estimate is fine.',
      type: 'date',
      required: true,
      affectsEligibility: true,
    },
    {
      id: 'rentControlled',
      label: 'Is your home rent-controlled?',
      helpText:
        'Most homes built after June 13, 1979 are not. If you are not sure, a Rent Board counselor can help at 415-252-4600.',
      type: 'boolean',
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'rentReduced',
      label: 'Did your landlord lower your rent to match the loss?',
      helpText: 'Answer no if the reduction was much less than the loss.',
      type: 'boolean',
      allowUnsure: true,
      affectsEligibility: true,
    },
  ],
  eligibilityRules: [
    {
      conditions: [
        { questionId: 'rentControlled', operator: 'eq', value: false },
      ],
      outcome: 'exception',
      explanation:
        'This petition is only for rent-controlled homes. Your lease or other laws may still protect you, so talk to a Rent Board counselor or a tenant counselor.',
    },
    {
      conditions: [{ questionId: 'rentReduced', operator: 'eq', value: true }],
      outcome: 'exception',
      explanation:
        'This petition is for a lost service without a matching rent reduction. If you think the reduction was too small, ask a Rent Board counselor about your options.',
    },
    {
      conditions: [
        { questionId: 'dateRemoved', operator: 'answered' },
        { questionId: 'rentControlled', operator: 'eq', value: true },
        { questionId: 'rentReduced', operator: 'eq', value: false },
      ],
      outcome: 'possible',
      explanation:
        'You may be able to ask the Rent Board for a rent reduction. You would need to show that the service came with your home and that the loss is substantial.',
    },
  ],
  actionSteps: [
    {
      title: 'Check whether your home is covered',
      description:
        'Some units are not covered. Call a Rent Board counselor at 415-252-4600 if you are not sure.',
      sourceIds: ['petition-coverage'],
      when: [{ questionId: 'rentControlled', operator: 'unanswered' }],
    },
    {
      title: 'Gather your records',
      description:
        'Collect the items in the checklist below. They help show that the service came with your home and when you lost it.',
      sourceIds: ['rules-1010'],
    },
    {
      title: 'Ask your landlord in writing',
      description:
        'Send the letter below and keep a copy, with proof of the date you sent it.',
      sourceIds: ['ordinance-offset'],
      when: [
        { questionId: 'rentControlled', operator: 'eq', value: true },
        { questionId: 'rentReduced', operator: 'eq', value: false },
      ],
    },
    {
      title: 'You can still ask your landlord in writing',
      description:
        'You can send the letter below while you check whether your home is covered. Keep a copy.',
      sourceIds: ['petition-coverage'],
      when: [
        { questionId: 'rentControlled', operator: 'unanswered' },
        { questionId: 'rentReduced', operator: 'eq', value: false },
      ],
    },
    {
      title: 'Check whether your rent went down',
      description:
        'Compare what you paid before and after the service was taken away. Then update your answer here.',
      sourceIds: ['rules-1010'],
      when: [{ questionId: 'rentReduced', operator: 'unanswered' }],
    },
    {
      title: 'If you cannot agree, consider a Rent Board petition',
      description:
        'Filing is free. The Rent Board can lower your rent for the loss, but it cannot make your landlord bring the service back. A reduction is not automatic.',
      sourceIds: ['rules-1010', 'petition-free', 'petition-limits'],
      when: [
        { questionId: 'rentControlled', operator: 'eq', value: true },
        { questionId: 'rentReduced', operator: 'eq', value: false },
      ],
    },
    {
      title: 'Do not wait too long to file',
      description:
        'A rent reduction usually reaches back only one year before you file. There are limited exceptions.',
      sourceIds: ['petition-one-year'],
      when: [
        { questionId: 'rentControlled', operator: 'eq', value: true },
        { questionId: 'rentReduced', operator: 'eq', value: false },
      ],
    },
  ],
  evidenceChecklist: [
    'Lease or rental agreement, and any listing that mentions the service',
    'Photos of the service before and after',
    'Any notice from your landlord about the change',
    'Messages with your landlord about the loss',
    'Rent records from before and after the change',
    'Prices for a similar service nearby, such as a parking space',
  ],
  letterTemplate: [
    '{{today}}',
    '',
    'Dear {{landlordName}},',
    '',
    'I rent the home at {{unitAddress}}. I am writing about a service that came with my home and is no longer available: {{serviceRemoved}}. It was taken away on or about {{dateRemoved}}.',
    '',
    'Please restore this service, or lower my rent by an amount that matches the loss.',
    '',
    'For rent-controlled homes, section 10.10 of the San Francisco Rent Board Rules and Regulations lets a tenant petition for a rent reduction when housing services are substantially decreased without a matching reduction in rent. I would prefer to settle this with you directly.',
    '',
    'Please reply in writing and let me know what you plan to do.',
    '',
    'Thank you,',
    '{{tenantName}}',
  ].join('\n'),
  escalationResources: [
    {
      title: 'Rent Board petition for decreased housing services',
      description: 'The form, how to file it and what happens next.',
      url: PETITION_PAGE,
    },
    {
      title: 'San Francisco Rent Board counselors',
      description:
        'Free counseling on Rent Ordinance topics at 415-252-4600. They cannot give legal advice.',
      url: 'https://www.sf.gov/speak-rent-board-counselor',
    },
  ],
};

export const serviceIssues: TenantIssue[] = [serviceRemoved];
