// Workflow 2: decreased housing services (SF Rent Ordinance; Rent Board Rules
// and Regulations §10.10). Owned by the legal catalog workstream (B2).
//
// DRAFT: every source is 'ai-only' until a human opens the URL and matches the
// quote. §37.2 quotes were copied from amlegal in a browser on the checkedOn
// date; Rent Board Rule §10.10 from the sf.gov Rules page (Part X, dated
// Aug 13, 2024), checked identical to the current complete Rules PDF
// (625_RR_Complete_1-13-26.pdf, pp. Part X-1 to X-2).

import type { LegalSource, TenantIssue } from '../types.ts';

const CHECKED_ON = '2026-12-03';
const PETITION_PAGE =
  'https://sf.gov/request-rent-reduction-decreased-housing-services';
const HOUSING_SERVICES_PAGE = 'https://sf.gov/information/housing-services';

const source = (
  id: string,
  url: string,
  title: string,
  quote: string,
): LegalSource => ({
  id,
  title,
  citation:
    'S.F. Admin. Code ch. 37 and Rent Board Rules § 10.10 (as summarized by the SF Rent Board)',
  url,
  jurisdiction: 'SF',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote,
});

const SEC_37_2_URL =
  'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-15949';

const ordinance = (
  id: string,
  section: string,
  quote: string,
): LegalSource => ({
  id,
  title: 'S.F. Administrative Code § 37.2 (Rent Ordinance definitions)',
  citation: `S.F. Admin. Code § ${section}`,
  url: SEC_37_2_URL,
  jurisdiction: 'SF',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote,
});

const RULES_PART_X_URL =
  'https://www.sf.gov/reports--august-2024--rent-board-rules-and-regulations-part-x-tenant-petition-arbitration';

const rule10_10 = (id: string, sub: string, quote: string): LegalSource => ({
  id,
  title: 'SF Rent Board Rules and Regulations § 10.10 (Decrease in Services)',
  citation: `S.F. Rent Bd. Rules & Regs. § 10.10${sub}`,
  url: RULES_PART_X_URL,
  jurisdiction: 'SF',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote,
});

const sources: LegalSource[] = [
  rule10_10(
    'sf-rules-10.10a',
    '(a)',
    'A tenant may petition for a reduction of base rent where a landlord, without a corresponding reduction in rent, has (1) substantially decreased housing services, including any service added after commencement of the tenancy and for which additional consideration was paid when it was provided',
  ),
  rule10_10(
    'sf-rules-10.10a-expected',
    '(a)',
    '(2) failed to provide housing services reasonably expected under the circumstances, or (3) failed to provide a housing service verifiably promised by the landlord prior to commencement of the tenancy.',
  ),
  rule10_10(
    'sf-rules-10.10b',
    '(b)',
    'The petition shall be accompanied by a statement setting forth the nature and value of the service for which the decrease is being sought, and the date the decrease began and ended, if applicable.',
  ),
  rule10_10(
    'sf-rules-10.10c',
    '(c)',
    "No rent decrease as requested in the tenant's petition will be allowed prior to one year preceding the filing of the petition except where one or more of the following is found:",
  ),
  rule10_10(
    'sf-rules-10.10d',
    '(d)(1)',
    "Actual notice occurs when the tenant or any reliable person or entity informs the landlord, or the landlord's agents, orally or in writing, of a decrease in housing services",
  ),
  ordinance(
    'sf-admin-37.2g',
    '37.2(g)',
    'Services provided by the landlord connected with the use or occupancy of a rental unit including, but not limited to:',
  ),
  ordinance(
    'sf-admin-37.2r-offset',
    '37.2(r)',
    'Any severance, substantial reduction, or removal of a housing service, even if permitted under Section 37.9(a), shall be offset by a corresponding reduction in rent.',
  ),
  ordinance(
    'sf-admin-37.2r-severance',
    '37.2(r)',
    'supplied in connection with the use or occupancy of a unit, may not be severed from the tenancy by the landlord without just cause as required by Section 37.9(a).',
  ),
  ordinance(
    'sf-admin-37.2r-petition',
    '37.2(r)',
    'Either a landlord or a tenant may file a petition with the Rent Board to determine the amount of the rent reduction.',
  ),
  source(
    'sf-housing-services-definition',
    HOUSING_SERVICES_PAGE,
    'SF Rent Board: Housing services',
    'A housing service is any service related to the use or occupancy of a rental unit',
  ),
  source(
    'sf-decrease-petition-overview',
    PETITION_PAGE,
    'SF Rent Board: Request a rent reduction for decreased housing services',
    "the landlord has substantially decreased a housing service without reducing the tenant's rent.",
  ),
  source(
    'sf-decrease-petition-coverage',
    PETITION_PAGE,
    'SF Rent Board: Request a rent reduction for decreased housing services',
    'This petition is only available for tenants in a rent controlled unit.',
  ),
  source(
    'sf-decrease-petition-one-year',
    PETITION_PAGE,
    'SF Rent Board: Request a rent reduction for decreased housing services',
    'Rent reductions are limited to the one-year period before the petition is filed',
  ),
  source(
    'sf-decrease-petition-no-restoration',
    PETITION_PAGE,
    'SF Rent Board: Request a rent reduction for decreased housing services',
    'The Rent Board has no authority to compel the landlord to restore the service, but can only order a rent reduction for the loss of the housing service.',
  ),
  source(
    'sf-tenant-petitions-fee',
    'https://www.sf.gov/tenant-petitions',
    'SF Rent Board: Tenant petitions',
    'There is no charge for filing the petition.',
  ),
];

const decreasedHousingServices: TenantIssue = {
  id: 'decreased-housing-services',
  category: 'housing-services',
  jurisdiction: 'SF',
  title: 'My landlord took away parking, laundry, storage or another service',
  shortDescription:
    'If a service that came with your rent is removed or reduced, you may be able to ask the Rent Board for a rent reduction.',
  summary:
    'Under San Francisco’s Rent Ordinance, “housing services” include parking, laundry facilities, heat, elevator service, repairs, furnishings and other services connected with your unit. Parking, garages, storage spaces and laundry rooms supplied with your unit cannot be taken away without just cause, and any substantial reduction or removal of a housing service must be offset by a corresponding reduction in rent. If your landlord reduces or removes a service without lowering your rent, tenants in rent-controlled units can petition the Rent Board for a rent reduction. Filing is free. The Rent Board cannot force your landlord to restore the service; it can only order a rent reduction, and reductions are generally limited to the year before you file. Whether you qualify depends on your unit and the facts, so this tool does not assume you do.',
  keywords: [
    'housing services',
    'decreased services',
    'parking',
    'garage',
    'laundry',
    'storage',
    'gym',
    'amenity',
    'removed',
    'rent reduction',
    'rent board petition',
    '10.10',
  ],
  workflow: 'guided',
  eligibility: [
    'You live in a rent-controlled unit in San Francisco.',
    'The service was provided or verifiably promised when your tenancy began, was reasonably expected (like heat or water), or was added later and you paid extra for it.',
    'Your landlord substantially reduced or removed the service without reducing your rent.',
  ],
  exceptions: [
    'The petition is not available for most tenants in units built after June 13, 1979, or in affordable housing units such as Section 8.',
    'Rent reductions are limited to the one year before the petition is filed, unless there are extraordinary circumstances or the landlord had long-term notice of the problem.',
    'A service added after your tenancy began counts only if you paid extra for it.',
    'The Rent Board can order a rent reduction but cannot require the landlord to restore the service.',
  ],
  sources,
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
      id: 'serviceType',
      label: 'Which service was removed or reduced?',
      type: 'select',
      options: [
        { label: 'Parking', value: 'parking' },
        { label: 'Laundry', value: 'laundry' },
        { label: 'Storage', value: 'storage' },
        { label: 'Gym or other shared facility', value: 'shared-facility' },
        { label: 'Something else', value: 'other' },
      ],
      required: true,
    },
    {
      id: 'serviceDescription',
      label: 'Describe the service and what changed',
      helpText:
        'For example: “My assigned garage space was taken away” or “The laundry room has been closed.”',
      type: 'text',
    },
    {
      id: 'rentControlled',
      label: 'Is your unit covered by San Francisco rent control?',
      helpText:
        'The petition is not available for most units built after June 13, 1979, or affordable housing such as Section 8. If you are not sure, a tenant counselor or the Rent Board can help you check.',
      type: 'select',
      options: [
        { label: 'Yes', value: 'yes' },
        { label: 'No', value: 'no' },
      ],
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'includedAtStart',
      label: 'How did the service become part of your tenancy?',
      helpText:
        'Services count if they came with your tenancy, were promised before you moved in, are reasonably expected (like heat or water), or were added later for extra rent or fees.',
      type: 'select',
      options: [
        { label: 'It is in my lease', value: 'in-lease' },
        {
          label: 'It was provided or promised before I moved in',
          value: 'provided',
        },
        {
          label:
            'It is reasonably expected (for example heat, water or elevator)',
          value: 'expected',
        },
        {
          label: 'It was added later and I pay extra for it',
          value: 'added-paid',
        },
        {
          label: 'It was added later at no extra cost',
          value: 'no',
        },
      ],
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'rentReduced',
      label: 'Did your landlord lower your rent to make up for the loss?',
      type: 'boolean',
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'lossDate',
      label: 'When did you lose the service (or when was it reduced)?',
      type: 'date',
    },
    {
      id: 'landlordNotified',
      label: 'Have you already told your landlord about the problem?',
      type: 'boolean',
    },
  ],
  eligibilityRules: [
    {
      conditions: [
        { questionId: 'rentControlled', operator: 'eq', value: 'no' },
      ],
      outcome: 'exception',
      explanation:
        'The Rent Board petition is only available to tenants in rent-controlled units.',
    },
    {
      conditions: [{ questionId: 'rentReduced', operator: 'eq', value: true }],
      outcome: 'exception',
      explanation:
        'Your landlord already reduced your rent for the loss. A petition covers decreases made without a corresponding rent reduction.',
    },
    {
      conditions: [
        { questionId: 'includedAtStart', operator: 'eq', value: 'no' },
      ],
      outcome: 'exception',
      explanation:
        'Under Rent Board Rule 10.10, a service added after your tenancy began counts only if you paid extra for it. A tenant counselor can help if you think the service was promised earlier.',
    },
    {
      conditions: [
        { questionId: 'rentControlled', operator: 'eq', value: 'yes' },
        { questionId: 'includedAtStart', operator: 'neq', value: 'no' },
        { questionId: 'rentReduced', operator: 'eq', value: false },
      ],
      outcome: 'possible',
      explanation:
        'Your unit is rent-controlled, the service was part of your tenancy, and your rent was not reduced. Whether the decrease is substantial is decided by the Rent Board.',
    },
  ],
  actionSteps: [
    {
      title: 'Document the loss',
      description:
        'Write down what the service was, when it changed, and how it affects you. Take photos (for example, a locked laundry room or a reassigned parking space).',
      sourceIds: ['sf-admin-37.2g', 'sf-housing-services-definition'],
    },
    {
      title: 'Tell your landlord in writing',
      description:
        'Send the letter below asking your landlord to restore the service or reduce your rent, and keep a copy. Notice is not required before you file a petition, but proof that your landlord knew about the problem can matter: rent reductions normally go back only one year before filing, and long-term notice to the landlord is one of the exceptions.',
      sourceIds: [
        'sf-admin-37.2r-offset',
        'sf-rules-10.10c',
        'sf-rules-10.10d',
      ],
      when: [{ questionId: 'rentControlled', operator: 'neq', value: 'no' }],
    },
    {
      title: 'File a decrease-in-services petition',
      description:
        'If the service is not restored, you can file the Rent Board’s Tenant Petition (Form 516A, with Form A listing each lost service). Include the nature and value of each service and the date the decrease began (and ended, if it did). There is no filing fee. The case usually goes to mediation, and then to an arbitration hearing if needed.',
      sourceIds: [
        'sf-rules-10.10a',
        'sf-rules-10.10b',
        'sf-admin-37.2r-petition',
        'sf-decrease-petition-overview',
        'sf-tenant-petitions-fee',
      ],
      when: [
        { questionId: 'rentControlled', operator: 'eq', value: 'yes' },
        { questionId: 'rentReduced', operator: 'eq', value: false },
      ],
    },
    {
      title: 'Don’t wait too long',
      description:
        'Rent reductions are generally limited to the one year before you file, unless your landlord had long-term notice of the problem or there are extraordinary circumstances.',
      sourceIds: ['sf-rules-10.10c', 'sf-decrease-petition-one-year'],
      when: [{ questionId: 'rentControlled', operator: 'eq', value: 'yes' }],
    },
    {
      title: 'Know what the Rent Board can do',
      description:
        'The Rent Board can order a rent reduction for the lost service, but it cannot make your landlord restore it.',
      sourceIds: ['sf-decrease-petition-no-restoration'],
    },
  ],
  evidenceChecklist: [
    'Your lease, or anything showing the service was included when you moved in (ads, emails, house rules)',
    'Photos or video showing the service before and after the change',
    'Notices from your landlord about the change',
    'Copies of your written requests to your landlord, with dates',
    'Rent receipts showing your rent did not go down',
  ],
  letterTemplate: [
    '{{today}}',
    '',
    'To: {{landlordName}}',
    'Re: Decrease in housing services at {{unitAddress}}',
    '',
    'Dear {{landlordName}},',
    '',
    'I am writing about a housing service at {{unitAddress}} that was part of my tenancy and has been removed or reduced: {{serviceDescription}}. This change began on or about {{lossDate}}, and my rent has not been reduced.',
    '',
    'Please restore this service. If you do not intend to restore it, please let me know in writing what corresponding reduction in rent you propose.',
    '',
    'San Francisco Administrative Code section 37.2(r) provides that any severance, substantial reduction, or removal of a housing service shall be offset by a corresponding reduction in rent, and that a tenant may petition the Rent Board to determine the amount. I would prefer to resolve this directly with you.',
    '',
    'I would appreciate a response within 14 days of this letter.',
    '',
    'Sincerely,',
    '{{tenantName}}',
  ].join('\n'),
  escalationResources: [
    {
      title:
        'SF Rent Board: Request a rent reduction for decreased housing services',
      description:
        'How to file the decrease-in-services petition (Form 516A), what to include, and what happens at mediation and arbitration.',
      url: PETITION_PAGE,
    },
    {
      title: 'SF Rent Board: Housing services',
      description: 'What counts as a housing service under the Rent Ordinance.',
      url: HOUSING_SERVICES_PAGE,
    },
    {
      title: 'SF Rent Board: Tenant petitions',
      description: 'All tenant petition types and how to file them.',
      url: 'https://www.sf.gov/tenant-petitions',
    },
  ],
};

export const housingServicesIssues: TenantIssue[] = [decreasedHousingServices];
