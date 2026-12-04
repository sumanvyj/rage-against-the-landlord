// San Francisco harassment and buyout issues. Informational only. Lockouts,
// eviction notices and retaliation live in entry-lockout.ts and
// common-problems.ts. Owned by the legal catalog workstream.

import type { TenantIssue } from '../types.ts';
import { lawHelpCA, rentBoardCounseling, sfSource, SF_GOV } from './sources.ts';

const SF_HARASSMENT = 'information--sec-3710b-tenant-harassment';
const SF_WRONGFUL_EVICTION = 'report-wrongful-eviction';
const SF_BUYOUTS = 'information--sec-379e-tenant-buyout-agreements';

const harassmentSource = (id: string, quote: string) =>
  sfSource(
    id,
    SF_HARASSMENT,
    'S.F. Admin. Code § 37.10B (tenant harassment), via SF Rent Board',
    'S.F. Admin. Code § 37.10B',
    quote,
  );

const wrongfulEvictionSource = (id: string, quote: string) =>
  sfSource(
    id,
    SF_WRONGFUL_EVICTION,
    'SF Rent Board: Report a wrongful eviction',
    'S.F. Admin. Code ch. 37 (as summarized by the SF Rent Board)',
    quote,
  );

const wrongfulEvictionResource = {
  title: 'SF Rent Board: Report a wrongful eviction or harassment',
  description:
    'File a Report of Alleged Wrongful Eviction, including reports of landlord harassment.',
  url: `${SF_GOV}${SF_WRONGFUL_EVICTION}`,
};

const harassment: TenantIssue = {
  id: 'sf-landlord-harassment',
  category: 'harassment',
  jurisdiction: 'SF',
  title: 'My landlord is harassing me (San Francisco)',
  shortDescription:
    'San Francisco law bans landlords from harassing tenants in bad faith, including threats, abusing entry and cutting services.',
  summary:
    'San Francisco’s Rent Ordinance (Section 37.10B) lists things a landlord, or anyone working for them, may not do in bad faith. These include cutting off services, refusing required repairs, abusing the right to enter, pressuring you to move out through fraud, intimidation or coercion, threatening physical harm, and refusing your rent. You can report harassment to the Rent Board, and some kinds (cutting services or failing to repair) can support a petition for a rent reduction. A court may award damages for violations. A tenant counselor or lawyer can help you decide what to do.',
  keywords: [
    'harassment',
    'harass',
    'intimidation',
    'threats',
    'pressure to move out',
    'bad faith',
    'quiet enjoyment',
    'refuses rent',
  ],
  workflow: 'information',
  eligibility: [
    'You rent in San Francisco.',
    'Your landlord, or someone acting for them, did one of the things listed in Section 37.10B in bad faith.',
  ],
  exceptions: [
    'Section 37.10B doesn’t stop a landlord from evicting a tenant through lawful legal means.',
    'Rent Board rent reductions are limited to the service and repair items, (a)(1)–(3).',
  ],
  sources: [
    harassmentSource(
      'sf-harassment-intro',
      '(a) No landlord, and no agent, contractor, subcontractor or employee of the landlord shall do any of the following in bad faith:',
    ),
    harassmentSource(
      'sf-harassment-services',
      '(1) Interrupt, terminate or fail to provide housing services required by contract or by State, County or local housing, health or safety laws;',
    ),
    harassmentSource(
      'sf-harassment-repairs',
      '(2) Fail to perform repairs and maintenance required by contract or by State, County or local housing, health or safety laws;',
    ),
    harassmentSource(
      'sf-harassment-access',
      '(4) Abuse the landlord’s right of access into a rental housing unit as that right is provided by law;',
    ),
    harassmentSource(
      'sf-harassment-threats',
      '(8) Threaten the tenant, by word or gesture, with physical harm;',
    ),
    harassmentSource(
      'sf-harassment-rent',
      '(11) Refuse to accept or acknowledge receipt of a tenant’s lawful rent payment;',
    ),
    harassmentSource(
      'sf-harassment-privacy',
      '(14) Request information that violates a tenant’s right to privacy, including but not limited to residence or citizenship status or social security number;',
    ),
    harassmentSource(
      'sf-harassment-rent-board',
      'Violation of Sections 37.10B(a)(1) – (3) is a substantial and significant decrease in services as defined in Section 37.2(g) and tenants may file a petition with the Rent Board for a reduction in rent.',
    ),
    harassmentSource(
      'sf-harassment-eviction-ok',
      '(b) Nothing in this Section 37.10B shall be construed as to prevent the lawful eviction of a tenant by appropriate legal means.',
    ),
    wrongfulEvictionSource(
      'sf-report-harassment',
      'If the allegation involves landlord harassment as described in Section 37.10B(a)(1)–(6) and (8)–(14) of the Rent Ordinance, the Rent Board will direct the landlord to submit a written response to the Board within seven days.',
    ),
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Keep a log',
      description:
        'Write down each incident with the date, time, what happened and who was there. Save texts, emails, voicemails, photos and video.',
      sourceIds: ['sf-harassment-intro'],
    },
    {
      title: 'Report it to the Rent Board',
      description:
        'File a Report of Alleged Wrongful Eviction. For harassment covered by Section 37.10B, the Rent Board will ask the landlord for a written response within seven days.',
      sourceIds: ['sf-report-harassment'],
    },
    {
      title: 'Ask about a rent reduction',
      description:
        'If the harassment involves cutting services or failing to make repairs, you may be able to petition the Rent Board for a rent reduction.',
      sourceIds: ['sf-harassment-rent-board'],
    },
    {
      title: 'Talk to a tenant counselor or lawyer',
      description:
        'They can help you decide whether to take further action. If you feel physically unsafe, call 911.',
      sourceIds: ['sf-harassment-threats'],
    },
  ],
  evidenceChecklist: [
    'A dated log of each incident',
    'Texts, emails, letters and voicemails from the landlord or their agents',
    'Photos or video',
    'Names and contact details of witnesses',
  ],
  escalationResources: [
    wrongfulEvictionResource,
    rentBoardCounseling,
    lawHelpCA,
  ],
};

const buyout: TenantIssue = {
  id: 'sf-buyout-offer',
  category: 'harassment',
  jurisdiction: 'SF',
  title: 'My landlord is offering me money to move out (San Francisco)',
  shortDescription:
    'You don’t have to accept a buyout. San Francisco landlords must give you a disclosure first, and you can cancel within 45 days.',
  summary:
    'In San Francisco, before a landlord starts buyout negotiations, they must give each tenant a written disclosure on a Rent Board form. It must say that you have the right not to negotiate or sign, that you may talk to a lawyer first, and that you can cancel (rescind) a signed buyout agreement for up to 45 days. Landlords may not use threats or intimidation alongside buyout offers. Talk to a tenant counselor before you sign anything.',
  keywords: [
    'buyout',
    'buy out',
    'cash for keys',
    'offer money to move',
    'pay me to leave',
    'move out offer',
    'rescind',
  ],
  workflow: 'information',
  eligibility: [
    'You rent in San Francisco and your landlord wants to pay you to move out.',
  ],
  exceptions: [
    'An agreement to settle a pending eviction (unlawful detainer) case is not a buyout agreement under this law.',
  ],
  sources: [
    sfSource(
      'sf-buyout-disclosure',
      SF_BUYOUTS,
      'S.F. Admin. Code § 37.9E (tenant buyout agreements), via SF Rent Board',
      'S.F. Admin. Code § 37.9E(d)',
      'Prior to commencing Buyout Negotiations for a rental unit, the landlord shall provide each tenant in that rental unit a written disclosure, on a form developed and authorized by the Rent Board, that shall include the following:',
    ),
    sfSource(
      'sf-buyout-right-to-refuse',
      SF_BUYOUTS,
      'S.F. Admin. Code § 37.9E (tenant buyout agreements), via SF Rent Board',
      'S.F. Admin. Code § 37.9E(d)(1)',
      '(1) A statement that the tenant has a right not to enter into a Buyout Agreement or Buyout Negotiations;',
    ),
    sfSource(
      'sf-buyout-attorney',
      SF_BUYOUTS,
      'S.F. Admin. Code § 37.9E (tenant buyout agreements), via SF Rent Board',
      'S.F. Admin. Code § 37.9E(d)(2)',
      '(2) A statement that the tenant may choose to consult with an attorney before entering into a Buyout Agreement or Buyout Negotiations;',
    ),
    sfSource(
      'sf-buyout-rescind',
      SF_BUYOUTS,
      'S.F. Admin. Code § 37.9E (tenant buyout agreements), via SF Rent Board',
      'S.F. Admin. Code § 37.9E(d)(3)',
      '(3) A statement that the tenant may rescind the Buyout Agreement for up to 45 days after the Buyout Agreement is fully executed;',
    ),
    sfSource(
      'sf-buyout-settlement',
      SF_BUYOUTS,
      'S.F. Admin. Code § 37.9E (tenant buyout agreements), via SF Rent Board',
      'S.F. Admin. Code § 37.9E(c)',
      'An agreement to settle a pending unlawful detainer action shall not be a “Buyout Agreement.”',
    ),
    harassmentSource(
      'sf-harassment-buyout-threats',
      '(6) Attempt to coerce the tenant to vacate with offer(s) of payments to vacate which are accompanied with threats or intimidation;',
    ),
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'You don’t have to negotiate',
      description:
        'You have the right to say no to buyout talks and to any buyout agreement.',
      sourceIds: ['sf-buyout-right-to-refuse'],
    },
    {
      title: 'Ask for the disclosure form',
      description:
        'The landlord must give you a Rent Board disclosure form before starting buyout negotiations.',
      sourceIds: ['sf-buyout-disclosure'],
    },
    {
      title: 'Get advice before signing',
      description:
        'You may consult a lawyer or tenant counselor first. Leaving a rent-controlled unit can be hard to undo.',
      sourceIds: ['sf-buyout-attorney'],
    },
    {
      title: 'Know your 45 days',
      description:
        'If you sign, you can cancel the buyout agreement for up to 45 days after it is fully signed.',
      sourceIds: ['sf-buyout-rescind'],
    },
    {
      title: 'Report threats',
      description:
        'Offers that come with threats or intimidation can be harassment. You can report them to the Rent Board.',
      sourceIds: ['sf-harassment-buyout-threats'],
    },
  ],
  evidenceChecklist: [
    'The disclosure form, if you got one, and the date you got it',
    'Every written offer and message about the buyout',
    'The date you signed any agreement',
  ],
  escalationResources: [
    {
      title: 'S.F. Admin. Code § 37.9E: Tenant buyout agreements',
      description: 'The full buyout law, as published by the Rent Board.',
      url: `${SF_GOV}${SF_BUYOUTS}`,
    },
    rentBoardCounseling,
    wrongfulEvictionResource,
  ],
};

export const harassmentIssues: TenantIssue[] = [harassment, buyout];
