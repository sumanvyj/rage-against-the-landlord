// Repair and habitability issues. Informational only. Per PLAN.md, never
// recommend rent withholding or repair-and-deduct; point tenants to a
// counselor instead. Owned by the legal catalog workstream.

import type { TenantIssue } from '../types.ts';
import { rentBoardCounseling, sfSource, SF_GOV } from './sources.ts';

const SF_HEAT = 'information--minimum-heat-requirements';
const DECREASED_SERVICES_URL =
  'https://sf.gov/request-rent-reduction-decreased-housing-services';

const heatSource = (id: string, quote: string) =>
  sfSource(
    id,
    SF_HEAT,
    'SF Rent Board: Minimum heat requirements',
    'S.F. Housing Code (as summarized by the SF Rent Board)',
    quote,
  );

const noHeat: TenantIssue = {
  id: 'sf-no-heat',
  category: 'repairs',
  jurisdiction: 'SF',
  title: 'My apartment doesn’t have enough heat (San Francisco)',
  shortDescription:
    'San Francisco landlords must provide a permanent heat source that can keep rooms at 70°F. Space heaters don’t count.',
  summary:
    'Heat is a required housing service in San Francisco. Most rental units must have a permanent heating source that can keep habitable rooms at 70°F, and if you don’t control the heat, the landlord must provide it 24 hours a day. Residential hotel rooms have a lower standard: 68°F during set hours. Providing portable space heaters doesn’t meet the requirement. If you don’t get enough heat, contact the Department of Building Inspection. If the landlord still doesn’t fix it, you may be able to petition the Rent Board for a rent reduction.',
  keywords: [
    'heat',
    'heating',
    'cold',
    'no heat',
    'heater',
    'space heater',
    'temperature',
    'radiator',
  ],
  workflow: 'information',
  eligibility: [
    'You rent in San Francisco and your unit can’t be kept warm enough with the heat the landlord provides.',
  ],
  exceptions: [
    'Residential hotel rooms have a different standard: 68°F for 13 hours a day.',
  ],
  sources: [
    heatSource(
      'sf-heat-required',
      'Heat is an essential housing service that a landlord is required by law to provide to all tenants.',
    ),
    heatSource(
      'sf-heat-70',
      'In all residential rental units except for hotel rooms, the San Francisco Housing Code requires that a permanent heating source be provided that is capable of maintaining a minimum room temperature of 70 degrees Fahrenheit at a point three feet above the floor in all habitable rooms, excluding bathrooms and hallways.',
    ),
    heatSource(
      'sf-heat-24-hours',
      'When the heating facilities are not under the control of the tenant, the landlord must provide that heat 24 hours a day.',
    ),
    heatSource(
      'sf-heat-hotel',
      'If the rental unit is a residential hotel room, the landlord must provide a permanent heating source capable of maintaining a minimum room temperature of 68 degrees Fahrenheit for 13 hours a day, from 5 AM to 11 AM and also from 3 PM to 10 PM.',
    ),
    heatSource(
      'sf-heat-space-heaters',
      'The landlord does not comply with these heating requirements by allowing or providing portable space heaters.',
    ),
    heatSource(
      'sf-heat-dbi',
      'If the landlord does not provide the minimum amount of heat and/or an approved heating system, the tenant should contact a building inspector at the Department of Building Inspection.',
    ),
    heatSource(
      'sf-heat-petition',
      'If a landlord fails to provide adequate heat after being requested to do so by the tenant and/or a building inspector, the tenant may file a Tenant Petition at the Rent Board for a rent reduction based on a substantial decrease in housing services.',
    ),
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Ask your landlord for heat in writing',
      description:
        'Describe the problem and keep a copy. A portable space heater doesn’t meet the requirement.',
      sourceIds: ['sf-heat-70', 'sf-heat-space-heaters'],
    },
    {
      title: 'Measure the temperature',
      description:
        'Write down readings with the date and time, about three feet above the floor in living rooms and bedrooms.',
      sourceIds: ['sf-heat-70'],
    },
    {
      title: 'Contact the Department of Building Inspection',
      description:
        'A building inspector can issue a Notice of Violation ordering the landlord to provide adequate heat.',
      sourceIds: ['sf-heat-dbi'],
    },
    {
      title: 'Consider a Rent Board petition',
      description:
        'If the landlord still doesn’t provide adequate heat after being asked, you may be able to petition for a rent reduction.',
      sourceIds: ['sf-heat-petition'],
    },
  ],
  evidenceChecklist: [
    'Your written requests for heat and any replies',
    'Dated temperature readings',
    'Any Notice of Violation from the Department of Building Inspection',
  ],
  escalationResources: [
    {
      title: 'SF Rent Board: Minimum heat requirements',
      description: 'The heat standard and how to get help.',
      url: `${SF_GOV}${SF_HEAT}`,
    },
    {
      title:
        'SF Rent Board: Request a rent reduction for decreased housing services',
      description:
        'Petition for lower rent when the landlord doesn’t provide heat.',
      url: DECREASED_SERVICES_URL,
    },
    rentBoardCounseling,
  ],
};

export const repairsIssues: TenantIssue[] = [noHeat];
