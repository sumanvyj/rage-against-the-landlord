// Rent increase issues. Informational only: the SF Rent Ordinance and the
// statewide cap (AB 1482) are separate regimes and easy to misstate, so these
// entries have no eligibility rules. Owned by the legal catalog workstream.

import type { TenantIssue } from '../types.ts';
import {
  agSource,
  agTenantsResource,
  lawHelpCA,
  rentBoardCounseling,
} from './sources.ts';

const rentIncreaseNotice: TenantIssue = {
  id: 'rent-increase-notice',
  category: 'rent',
  jurisdiction: 'CA',
  title: 'My landlord raised my rent by text, or without enough notice',
  shortDescription:
    'California landlords must give written notice: 30 days for increases of 10% or less, 90 days for more.',
  summary:
    'In California, a landlord who raises the rent must deliver a formal written notice. A call, text or email is not enough. If the increase is 10% or less, the notice must be given at least 30 days before the increase takes effect; if it is more than 10%, at least 90 days. Local rent control and the statewide cap may also limit how much the rent can go up.',
  keywords: [
    'rent increase notice',
    '30 day notice',
    '90 day notice',
    'rent increase text',
    'rent increase email',
    'notice',
  ],
  workflow: 'information',
  eligibility: [
    'You rent a home in California and your landlord raised your rent.',
  ],
  exceptions: [
    'Proper notice doesn’t make an increase lawful if it exceeds a local rent control limit or the statewide cap.',
  ],
  sources: [
    agSource(
      'oag-rent-increase-written',
      'Cal. Civ. Code § 827',
      'When raising a tenant’s rent, landlords must deliver the tenant a formal written notice of the change. It is not enough for a landlord to call, text, or email that they plan on raising the rent.',
    ),
    agSource(
      'oag-rent-increase-timing',
      'Cal. Civ. Code § 827',
      'If the rent increase is 10% or less, landlords must provide notice 30 days before the increase can take effect. If the rent increase is more than 10%, the landlord must provide notice 90 days before it can take effect.',
    ),
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Check the notice was in writing',
      description:
        'A call, text or email that the rent is going up is not a formal written notice.',
      sourceIds: ['oag-rent-increase-written'],
    },
    {
      title: 'Count the days',
      description:
        'Count from when you received the notice to when the increase takes effect: at least 30 days for 10% or less, at least 90 days for more than 10%.',
      sourceIds: ['oag-rent-increase-timing'],
    },
    {
      title: 'Get advice if the notice falls short',
      description:
        'If the notice wasn’t in writing or wasn’t on time, talk to a tenant counselor or lawyer about your rights.',
      sourceIds: ['oag-rent-increase-written'],
    },
  ],
  evidenceChecklist: [
    'The rent increase notice or message, with the date you received it',
    'Your lease and current rent amount',
  ],
  escalationResources: [agTenantsResource, rentBoardCounseling, lawHelpCA],
};

const statewideRentCap: TenantIssue = {
  id: 'ca-rent-cap',
  category: 'rent',
  jurisdiction: 'CA',
  title: 'My unit isn’t rent-controlled. Is there any limit on increases?',
  shortDescription:
    'California’s Tenant Protection Act caps yearly increases for many units not covered by local rent control.',
  summary:
    'California’s Tenant Protection Act (AB 1482) caps rent increases for most residential tenants: a landlord cannot raise the rent more than 10% total, or 5% plus the change in the cost of living, whichever is lower, over 12 months. When tenants move out, the landlord may set a new starting rent. Some properties are not covered, including single-family homes not owned by a corporation or REIT, units built in the last 15 years, and units covered by a stricter local rent control law. In San Francisco, rent-controlled units follow the Rent Ordinance instead.',
  keywords: [
    'AB 1482',
    'tenant protection act',
    'rent cap',
    'statewide rent control',
    'not rent controlled',
    'new building',
    'single family home',
    'rent increase',
  ],
  workflow: 'information',
  eligibility: [
    'You rent in California and your unit is not covered by a more protective local rent control law.',
    'Your unit is not in one of the Act’s exempt categories.',
  ],
  exceptions: [
    'Single-family homes not owned or controlled by a corporation or real estate investment trust.',
    'Units issued a certificate of occupancy within the past 15 years.',
    'Units covered by a local rent control ordinance that is more protective (in SF, use the Rent Ordinance instead).',
    'Housing restricted as affordable housing, dorms, and some owner-occupied duplexes.',
  ],
  sources: [
    agSource(
      'oag-rent-cap',
      'Cal. Civ. Code § 1947.12',
      'Landlords cannot raise rent more than 10% total or 5% plus the percentage change in the cost of living – whichever is lower – over a 12-month period.',
    ),
    agSource(
      'oag-rent-cap-new-tenant',
      'Cal. Civ. Code § 1947.12',
      'If the tenants of a unit move out and new tenants move in, the landlord may establish the initial rent to charge.',
    ),
    agSource(
      'oag-rent-cap-single-family',
      'Cal. Civ. Code §§ 1946.2, 1947.12',
      'Single-family homes not owned or controlled by a corporation or real estate investment trust',
    ),
    agSource(
      'oag-rent-cap-15-years',
      'Cal. Civ. Code §§ 1946.2, 1947.12',
      'Units issued a certificate of occupancy within the past 15 years',
    ),
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Check whether SF rent control covers you first',
      description:
        'If your San Francisco unit is under the Rent Ordinance, its annual limit applies instead. Ask the Rent Board if you’re unsure.',
      sourceIds: ['oag-rent-cap'],
    },
    {
      title: 'Check the exemptions',
      description:
        'The cap doesn’t cover single-family homes not owned by a corporation or REIT, or units built within the last 15 years, among others.',
      sourceIds: ['oag-rent-cap-single-family', 'oag-rent-cap-15-years'],
    },
    {
      title: 'Add up increases over 12 months',
      description:
        'All increases within a 12-month period count together: no more than 10% total, or 5% plus the local change in the cost of living, whichever is lower.',
      sourceIds: ['oag-rent-cap'],
    },
    {
      title: 'Get advice',
      description:
        'If an increase seems to exceed the cap, talk to a tenant counselor or legal aid before refusing to pay.',
      sourceIds: ['oag-rent-cap'],
    },
  ],
  evidenceChecklist: [
    'Every rent increase notice from the last 12 months',
    'Your lease and rent payment records',
    'Information about who owns the property (a person, LLC or corporation)',
  ],
  escalationResources: [agTenantsResource, rentBoardCounseling, lawHelpCA],
};

export const rentIssues: TenantIssue[] = [rentIncreaseNotice, statewideRentCap];
