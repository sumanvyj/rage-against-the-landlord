// FAKE DATA FOR DEVELOPMENT AND TESTS ONLY.
// Nothing here is real law. Never ship these fixtures in the production app.

import type {
  ActionPlan,
  Answers,
  Applicability,
  LegalSource,
  Resource,
  TenantIssue,
} from './types.ts';

const fakeSource = (
  id: string,
  jurisdiction: LegalSource['jurisdiction'],
): LegalSource => ({
  id,
  title: `FAKE SOURCE ${id}`,
  citation: `Fixture Code §${id}`,
  url: `https://example.com/fixture/${id}`,
  jurisdiction,
  checkedOn: '2026-01-01',
  verifiedBy: 'ai-only',
  quote: 'Fixture text. This is not real law.',
});

const fakeResource = (name: string): Resource => ({
  title: `Fixture resource: ${name}`,
  description: 'Fake resource used for development.',
  url: `https://example.com/fixture/resources/${name}`,
});

/** Guided issue that exercises every question type and rule operator family. */
export const fixtureGuidedIssue: TenantIssue = {
  id: 'fixture-deposit-not-returned',
  category: 'deposits',
  jurisdiction: 'CA',
  title: 'My landlord kept my deposit (fixture)',
  shortDescription: 'Fixture: deposit not returned after move-out.',
  summary:
    'FIXTURE SUMMARY. Pretend law says a landlord must return a deposit or send an itemized statement within a set number of days after move-out.',
  keywords: ['deposit', 'move out', 'refund', 'fixture'],
  workflow: 'guided',
  eligibility: ['Fixture: you have moved out.', 'Fixture: you paid a deposit.'],
  exceptions: ['Fixture: you agreed in writing to apply the deposit to rent.'],
  sources: [fakeSource('fx-1', 'CA'), fakeSource('fx-2', 'CA')],
  questions: [
    { id: 'tenantName', label: 'Your name', type: 'text', required: true },
    { id: 'landlordName', label: 'Landlord name', type: 'text' },
    { id: 'unitAddress', label: 'Unit address', type: 'text', required: true },
    {
      id: 'moveOutDate',
      label: 'Date you moved out and returned keys',
      type: 'date',
      required: true,
      affectsEligibility: true,
    },
    {
      id: 'depositAmount',
      label: 'Deposit amount',
      helpText: 'Fixture help text: the total you paid.',
      type: 'number',
      required: true,
    },
    {
      id: 'receivedAnything',
      label: 'Have you received a refund or itemized statement?',
      type: 'boolean',
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'depositAppliedToRent',
      label: 'Did you agree in writing to use the deposit as rent?',
      type: 'select',
      options: [
        { label: 'Yes', value: 'yes' },
        { label: 'No', value: 'no' },
      ],
      allowUnsure: true,
      affectsEligibility: true,
    },
  ],
  eligibilityRules: [
    {
      conditions: [
        { questionId: 'depositAppliedToRent', operator: 'eq', value: 'yes' },
      ],
      outcome: 'exception',
      explanation: 'Fixture: the deposit was applied to rent by agreement.',
    },
    {
      conditions: [
        { questionId: 'moveOutDate', operator: 'daysSinceGt', value: 21 },
        { questionId: 'receivedAnything', operator: 'eq', value: false },
      ],
      outcome: 'possible',
      explanation: 'Fixture: the deadline has passed with nothing received.',
      landlordDeadline: 'Fixture: deadline to return your deposit',
    },
    {
      conditions: [
        { questionId: 'moveOutDate', operator: 'daysSinceLte', value: 21 },
      ],
      outcome: 'uncertain',
      explanation: 'Fixture: the deadline has not passed yet.',
      landlordDeadline: 'Fixture: deadline to return your deposit',
    },
  ],
  actionSteps: [
    {
      title: 'Gather your records',
      description: 'Fixture: collect your lease and move-out photos.',
      sourceIds: ['fx-1'],
    },
    {
      title: 'Send a request letter',
      description: 'Fixture: send the letter below.',
      sourceIds: ['fx-1', 'fx-2'],
      when: [
        { questionId: 'moveOutDate', operator: 'daysSinceGt', value: 21 },
        { questionId: 'receivedAnything', operator: 'eq', value: false },
      ],
    },
    {
      title: 'Wait for the deadline',
      description: 'Fixture: the landlord still has time to respond.',
      sourceIds: ['fx-2'],
      when: [
        { questionId: 'moveOutDate', operator: 'daysSinceLte', value: 21 },
      ],
    },
  ],
  evidenceChecklist: [
    'Fixture: lease',
    'Fixture: move-out photos',
    'Fixture: proof of deposit payment',
  ],
  letterTemplate: [
    '{{today}}',
    '',
    'Dear {{landlordName}},',
    '',
    'I moved out of {{unitAddress}} on {{moveOutDate}}. My deposit was {{depositAmount}}.',
    'FIXTURE LETTER. Please return my deposit or send an itemized statement.',
    '',
    'Sincerely,',
    '{{tenantName}}',
  ].join('\n'),
  escalationResources: [fakeResource('small-claims')],
  translations: {
    // Full fixture translation, exercising every IssueTranslation field.
    es: {
      reviewedBy: 'ai-only',
      title: 'Mi arrendador se quedó con mi depósito (fixture)',
      shortDescription: 'Fixture: no devolvieron el depósito tras la mudanza.',
      summary:
        'RESUMEN DE PRUEBA. Una ley ficticia dice que el arrendador debe devolver el depósito o enviar un estado detallado dentro de un plazo después de la mudanza.',
      keywords: ['depósito', 'mudanza', 'reembolso'],
      eligibility: ['Fixture: ya se mudó.', 'Fixture: pagó un depósito.'],
      exceptions: ['Fixture: aceptó por escrito usar el depósito como renta.'],
      evidenceChecklist: [
        'Fixture: contrato de arrendamiento',
        'Fixture: fotos de la mudanza',
        'Fixture: comprobante de pago del depósito',
      ],
      questions: {
        tenantName: { label: 'Su nombre' },
        landlordName: { label: 'Nombre del arrendador' },
        unitAddress: { label: 'Dirección de la unidad' },
        moveOutDate: { label: 'Fecha en que se mudó y devolvió las llaves' },
        depositAmount: {
          label: 'Monto del depósito',
          helpText: 'Texto de ayuda de prueba: el total que pagó.',
        },
        receivedAnything: {
          label: '¿Recibió un reembolso o un estado detallado?',
        },
        depositAppliedToRent: {
          label: '¿Aceptó por escrito usar el depósito como renta?',
          options: { yes: 'Sí', no: 'No' },
        },
      },
      ruleExplanations: [
        'Fixture: el depósito se usó como renta por acuerdo.',
        'Fixture: el plazo venció y no recibió nada.',
        'Fixture: el plazo aún no ha vencido.',
      ],
      actionSteps: [
        {
          title: 'Reúna sus documentos',
          description: 'Fixture: junte su contrato y fotos de la mudanza.',
        },
        {
          title: 'Envíe una carta de solicitud',
          description: 'Fixture: envíe la carta de abajo.',
        },
        {
          title: 'Espere el plazo',
          description:
            'Fixture: el arrendador todavía tiene tiempo para responder.',
        },
      ],
      letterTemplate: [
        '{{today}}',
        '',
        'Estimado/a {{landlordName}}:',
        '',
        'Me mudé de {{unitAddress}} el {{moveOutDate}}. Mi depósito fue de {{depositAmount}}.',
        'CARTA DE PRUEBA. Por favor devuelva mi depósito o envíe un estado detallado.',
        '',
        'Atentamente,',
        '{{tenantName}}',
      ].join('\n'),
    },
    // Deliberately partial: everything else falls back to English.
    'zh-Hant': {
      reviewedBy: 'ai-only',
      title: '房東扣留了我的押金（fixture）',
      keywords: ['押金', '退租', '退款'],
    },
  },
};

/** Second guided issue, SF, simpler. */
export const fixtureGuidedServicesIssue: TenantIssue = {
  id: 'fixture-amenity-removed',
  category: 'housing-services',
  jurisdiction: 'SF',
  title: 'My landlord took away parking (fixture)',
  shortDescription: 'Fixture: a housing service was removed.',
  summary: 'FIXTURE SUMMARY. Pretend SF rules cover removed services.',
  keywords: ['parking', 'laundry', 'amenity', 'fixture'],
  workflow: 'guided',
  eligibility: ['Fixture: the service was part of your tenancy.'],
  exceptions: [],
  sources: [fakeSource('fx-3', 'SF')],
  questions: [
    { id: 'tenantName', label: 'Your name', type: 'text', required: true },
    { id: 'landlordName', label: 'Landlord name', type: 'text' },
    { id: 'unitAddress', label: 'Unit address', type: 'text', required: true },
    {
      id: 'serviceRemoved',
      label: 'Which service was removed?',
      type: 'text',
      required: true,
    },
    {
      id: 'notifiedLandlord',
      label: 'Have you told your landlord in writing?',
      type: 'boolean',
      affectsEligibility: true,
    },
  ],
  eligibilityRules: [
    {
      conditions: [{ questionId: 'notifiedLandlord', operator: 'answered' }],
      outcome: 'possible',
      explanation: 'Fixture: you can ask for the service back.',
    },
  ],
  actionSteps: [
    {
      title: 'Ask for the service back',
      description: 'Fixture: send the letter below.',
      sourceIds: ['fx-3'],
    },
  ],
  evidenceChecklist: ['Fixture: lease showing the service'],
  letterTemplate:
    'Dear {{landlordName}},\n\nFIXTURE LETTER. {{serviceRemoved}} at {{unitAddress}} was removed. Please restore it.\n\n{{tenantName}}',
  escalationResources: [fakeResource('rent-board')],
};

/** Informational issue: no questionnaire. */
export const fixtureInfoIssue: TenantIssue = {
  id: 'fixture-entry-without-notice',
  category: 'privacy',
  jurisdiction: 'CA',
  title: 'My landlord comes in without notice (fixture)',
  shortDescription: 'Fixture: landlord entry rules.',
  summary: 'FIXTURE SUMMARY. Pretend law requires notice before entry.',
  keywords: ['entry', 'notice', 'privacy', 'fixture'],
  workflow: 'information',
  eligibility: ['Fixture: you rent your home.'],
  exceptions: ['Fixture: emergencies.'],
  sources: [fakeSource('fx-4', 'CA')],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Keep a log of entries',
      description: 'Fixture: note the date and time of each entry.',
      sourceIds: ['fx-4'],
    },
  ],
  evidenceChecklist: ['Fixture: entry log'],
  escalationResources: [fakeResource('tenant-counseling')],
};

/** Urgent issue: always routes to legal help. */
export const fixtureUrgentIssue: TenantIssue = {
  id: 'fixture-locked-out',
  category: 'harassment',
  jurisdiction: 'SF',
  title: 'My landlord locked me out (fixture)',
  shortDescription: 'Fixture: lockout. Get help now.',
  summary: 'FIXTURE SUMMARY. Pretend lockouts need immediate legal help.',
  keywords: ['lockout', 'locks changed', 'eviction', 'fixture'],
  workflow: 'urgent',
  eligibility: [],
  exceptions: [],
  sources: [fakeSource('fx-5', 'SF')],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Contact a tenant counselor today',
      description: 'Fixture: get qualified help immediately.',
      sourceIds: ['fx-5'],
    },
  ],
  evidenceChecklist: ['Fixture: photos of changed locks'],
  escalationResources: [
    fakeResource('emergency-legal-help'),
    fakeResource('tenant-counseling'),
  ],
};

export const fixtureIssues: TenantIssue[] = [
  fixtureGuidedIssue,
  fixtureGuidedServicesIssue,
  fixtureInfoIssue,
  fixtureUrgentIssue,
];

/** Partial answers for fixtureGuidedIssue; landlordName is deliberately missing. */
export const fixtureAnswers: Answers = {
  tenantName: 'Fixture Tenant',
  unitAddress: '123 Fixture St, Unit 4',
  moveOutDate: '2026-01-01',
  depositAmount: 2500,
  receivedAnything: false,
  depositAppliedToRent: 'no',
};

const basePlan = {
  evidenceChecklist: fixtureGuidedIssue.evidenceChecklist,
  escalationResources: fixtureGuidedIssue.escalationResources,
  sources: fixtureGuidedIssue.sources,
};

const [stepRecords, stepLetter, stepWait] = fixtureGuidedIssue.actionSteps;

/** One sample plan per applicability state, for rendering the UI. */
export const fixturePlans: Record<Applicability, ActionPlan> = {
  'potentially-applicable': {
    ...basePlan,
    applicability: 'potentially-applicable',
    explanation: ['Fixture: the deadline has passed with nothing received.'],
    steps: [stepRecords!, stepLetter!],
    letter:
      '2026-02-01\n\nDear [Landlord name],\n\nI moved out of 123 Fixture St, Unit 4 on 2026-01-01. My deposit was $2,500.00.\nFIXTURE LETTER. Please return my deposit or send an itemized statement.\n\nSincerely,\nFixture Tenant',
  },
  'exception-identified': {
    ...basePlan,
    applicability: 'exception-identified',
    explanation: ['Fixture: the deposit was applied to rent by agreement.'],
    steps: [stepRecords!],
  },
  'needs-more-information': {
    ...basePlan,
    applicability: 'needs-more-information',
    explanation: [
      'Fixture: we need your move-out date to know whether the deadline has passed.',
    ],
    steps: [stepRecords!, stepWait!],
  },
  'seek-legal-help': {
    applicability: 'seek-legal-help',
    explanation: ['Fixture: this situation needs qualified legal help now.'],
    steps: fixtureUrgentIssue.actionSteps,
    evidenceChecklist: fixtureUrgentIssue.evidenceChecklist,
    escalationResources: fixtureUrgentIssue.escalationResources,
    sources: fixtureUrgentIssue.sources,
  },
};
