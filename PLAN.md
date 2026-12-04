# Rage Against the Landlord — MVP Implementation Plan

## Objective

Build a polished, functional tenant rights portal for San Francisco in a 90-minute AI hackathon.

The product transforms local and state tenant protection laws into discoverable, actionable workflows. Instead of requiring tenants to know which legal questions to ask, we proactively surface their rights and help them exercise those rights.

Product name: **Rage Against the Landlord**

Tagline: **Your landlord has lawyers. You have us.**

## Engineering constraints

- Preserve the existing pnpm/Turborepo/TypeScript monorepo and Vite/React stack.
- Respect strict TypeScript, noUncheckedIndexedAccess and verbatimModuleSyntax.
- Do not upgrade dependencies or change existing tooling unnecessarily.
- Deploy as a fully static application on GitHub Pages.
- No backend, database, authentication, Docker, or external runtime API dependencies for the MVP.
- Use AI-assisted legal research and structured knowledge extraction at development time.
- Use deterministic, data-driven personalization at runtime.
- Keep tenant information entirely client-side and ephemeral.
- Preserve SESH_SESSION_PORT behavior.
- Prefer native React and CSS over introducing dependencies.
- Optimize for a compelling demo, not production completeness.

## Core user journey

1. User lands on a branded homepage showing categories of tenant issues.
2. User searches or browses recognizable problems.
3. User selects an issue and reads a plain-English explanation of their rights.
4. User sees eligibility requirements, exceptions, and official legal citations.
5. User answers a small number of issue-specific questions.
6. Application generates a personalized action plan containing:
   - Potential applicability of the protection.
   - Missing information or relevant exceptions.
   - Recommended next steps.
   - Evidence to collect.
   - An editable, personalized letter to their landlord.
   - Escalation options with links to official resources.
7. User copies the letter or action plan.

## Visual direction

Build a punk-inspired consumer advocacy product, not a conventional legal services website.

- Off-white paper background, near-black typography, deep red accents.
- Bold, condensed, oversized headings.
- Protest poster / editorial visual language.
- Strong borders, restrained shadows, occasional highlighter accents.
- Avoid gradients, excessive rounded corners, generic SaaS aesthetics, or AI sparkles.
- Responsive and accessible.
- The brand can be rebellious; legal content and generated letters should be professional, calm, precise, and factual.

Suggested copy:

- KNOW YOUR RIGHTS.
- MAKE THEM COUNT.
- What's your landlord doing?
- Build your case.
- Fight back — legally.
- The law is on your side. Find out how.

## Proposed repository structure

```text
apps/web/
  src/
    App.tsx
    styles/
      global.css
    features/
      discovery/
        DiscoveryPage.tsx
        IssueDetailPage.tsx
        discovery.css
      resolution/
        IntakePage.tsx
        ActionPlanPage.tsx
        resolution.css
    lib/
      routing.ts

packages/shared/
  src/
    index.ts
    types.ts
    fixtures.ts
    catalog/
      index.ts
      deposits.ts
      rent.ts
      housingServices.ts
      repairs.ts
      privacy.ts
      harassment.ts
    engine/
      index.ts
      generateActionPlan.ts
      renderTemplate.ts

docs/
  methodology.md

.github/
  workflows/
    deploy.yml
```

Each parallel coding session owns specific files. Avoid modifying files assigned to another session.

---

## Task A — Shared contracts and fixtures

Priority: P0

Dependencies: None

Complete and merge this task before starting the feature sessions.

Define shared TypeScript interfaces for the legal catalog, intake questions, applicability rules, generated action plans, and citations.

Use a simple data-driven contract resembling:

```ts
export type Category =
  | 'deposits'
  | 'rent'
  | 'repairs'
  | 'housing-services'
  | 'privacy'
  | 'harassment';

export type Answer = string | number | boolean;
export type Answers = Record<string, Answer>;

export interface LegalSource {
  id: string;
  title: string;
  citation: string;
  url: string;
  jurisdiction: 'SF' | 'CA';
  checkedOn: string;
}

export interface Question {
  id: string;
  label: string;
  helpText?: string;
  type:
    | 'text'
    | 'number'
    | 'date'
    | 'boolean'
    | 'select';
  options?: {
    label: string;
    value: string;
  }[];
  required?: boolean;
}

export interface Condition {
  questionId: string;
  operator: 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte';
  value: Answer;
}

export interface EligibilityRule {
  condition: Condition;
  outcome: 'possible' | 'exception' | 'uncertain';
  explanation: string;
}

export interface ActionStep {
  title: string;
  description: string;
  sourceIds: string[];
  when?: Condition[];
}

export interface Resource {
  title: string;
  description: string;
  url: string;
}

export interface TenantIssue {
  id: string;
  category: Category;
  jurisdiction: 'SF' | 'CA';
  title: string;
  shortDescription: string;
  summary: string;
  keywords: string[];

  workflow: 'guided' | 'information' | 'urgent';

  eligibility: string[];
  exceptions: string[];
  sources: LegalSource[];

  questions: Question[];
  eligibilityRules: EligibilityRule[];
  actionSteps: ActionStep[];
  evidenceChecklist: string[];

  letterTemplate?: string;
  escalationResources: Resource[];
}

export interface ActionPlan {
  applicability:
    | 'potentially-applicable'
    | 'exception-identified'
    | 'needs-more-information'
    | 'seek-legal-help';

  explanation: string[];
  steps: ActionStep[];
  evidenceChecklist: string[];
  letter?: string;
  escalationResources: Resource[];
  sources: LegalSource[];
}

export type GenerateActionPlan = (
  issue: TenantIssue,
  answers: Answers,
) => ActionPlan;
```

Refine these contracts only if necessary before merging.

Create one representative typed test fixture containing questions, rules, conditional steps, sources, and a letter template. Also create a mock action plan.

Define template syntax as `{{questionId}}`.

Establish frontend component interfaces:

```ts
interface DiscoveryPageProps {
  issues: TenantIssue[];
  onSelectIssue: (id: string) => void;
}

interface IssueDetailPageProps {
  issue: TenantIssue;
  onBack: () => void;
  onStart: () => void;
}

interface IntakePageProps {
  issue: TenantIssue;
  initialAnswers: Answers;
  onBack: () => void;
  onSubmit: (answers: Answers) => void;
}

interface ActionPlanPageProps {
  issue: TenantIssue;
  plan: ActionPlan;
  onBack: () => void;
  onRestart: () => void;
}
```

Acceptance criteria:

- Shared contracts are exported through @ratl/shared.
- Fixtures compile under strict TypeScript.
- All existing tests pass.
- Feature agents can implement against contracts and fixtures without waiting for the legal catalog or engine.
- Freeze the interfaces after merging unless integration reveals a blocker.

---

## Task B — AI-powered legal catalog

Priority: P0

Dependencies: Task A

Owns:

- packages/shared/src/catalog/**
- docs/methodology.md

This is the core AI research component.

Research San Francisco and California tenant protections using official, current government sources. Convert relevant laws into structured TenantIssue entries matching the shared contract.

### Priority 1: Three complete guided workflows

**1. Landlord has not returned my security deposit**

Research California Civil Code §1950.5.

Collect relevant facts, including move-out date, deposit amount, amount returned, and whether an itemized explanation was received.

Generate appropriate conditional steps, a document checklist, a refund or accounting request letter, and small claims court resources.

Distinguish cases where the applicable deadline has passed from those where it has not.

**2. Landlord has removed or reduced an amenity**

Research SF Rent Ordinance and Rent Board Rules and Regulations §10.10.

Example situations: loss of parking, laundry, gym access, storage, or other promised housing services.

Collect information about the service, original tenancy terms, substantiality of the loss, duration, notice to management, rent adjustments, and possible coverage.

Generate a restoration or rent adjustment request and explain the potential Rent Board petition process.

Do not assume the user qualifies for a rent reduction.

**3. Landlord has never paid interest on my security deposit**

Research SF Administrative Code Chapter 49.

Collect relevant tenancy duration, deposit information, previous payments or rent credits, and government-subsidized housing status.

Generate a request for an accounting and payment of applicable unpaid interest.

Do not implement an interest calculator unless current and historical rates, deductions, and exceptions are reliably verified.

### Priority 2: Additional informational issues

Add as many well-sourced entries as time permits:

- Deposit deductions for ordinary wear and tear.
- Excessive security deposit.
- Right to a pre-move-out inspection.
- Excessive rent increase.
- Insufficient rent increase notice.
- Broken heating or plumbing.
- Mold or pest infestation.
- Landlord entering without proper notice.
- Landlord harassment or retaliation.
- Illegal lockouts.
- Pressure to accept a move-out buyout.
- Eviction notices.

These can use informational workflows rather than a full questionnaire. High-risk issues should use the urgent workflow.

### Research sources

- California Attorney General tenant rights: https://oag.ca.gov/tenants
- California legislation: https://leginfo.legislature.ca.gov/
- San Francisco Rent Board: https://www.sf.gov/rentboard
- San Francisco tenant petitions: https://www.sf.gov/tenant-petitions
- California Courts self-help: https://selfhelp.courts.ca.gov/
- San Francisco municipal codes: https://codelibrary.amlegal.com/codes/san_francisco/latest/overview
- DataSF Rent Board petition categories: https://data.sf.gov/Housing-and-Buildings/Petitions-to-the-Rent-Board/6swy-cmkq

### Research requirements

- Every material legal claim must have an accurate official source.
- Read the relevant law and agency guidance, not just search snippets.
- Record source verification dates.
- Preserve jurisdiction, applicability requirements, effective dates, and exceptions.
- Do not invent deadlines, remedies, statutory citations, or monetary entitlements.
- Omit any issue or claim that cannot be verified.
- Clearly distinguish a statutory deadline from a suggested response deadline.
- Do not recommend withholding rent, ignoring eviction notices, or deducting repair expenses from rent.
- Urgent eviction, lockout, and dangerous housing situations should prioritize qualified local assistance.

Document the AI-assisted source-to-workflow extraction process in docs/methodology.md, including a reusable extraction prompt and verification checklist.

Acceptance criteria:

- Three complete, verified guided workflows.
- Approximately 10–15 total issues if research quality permits.
- Valid, unique issue IDs.
- All source IDs resolve.
- All rule and template references resolve to valid question IDs.
- Official sources are linked and dated.
- Catalog exports a single `tenantIssues: TenantIssue[]` array.

---

## Task C — Branding, homepage, issue discovery

Priority: P0

Dependencies: Task A

Owns:

- apps/web/src/styles/global.css
- apps/web/src/features/discovery/**

Implement the primary visual experience and shared design tokens.

### Homepage

- Rage Against the Landlord branding.
- Prominent tagline.
- San Francisco jurisdiction indicator.
- Search input: "What's your landlord doing?"
- Category cards with icons and issue counts.
- Featured rights section highlighting lesser-known protections.
- Search results and category filtering.
- Footer linking to methodology and legal information disclaimer.

Implement search using normalized titles, summaries, and keywords. No external search service or LLM necessary.

### Issue detail page

Display:

- Issue title in the tenant's own language.
- Plain-English summary.
- Eligibility and exceptions.
- Relevant legal citations.
- Primary CTA: "Build your case" for guided workflows.
- General next steps and resources for informational workflows.
- Prominent legal assistance guidance for urgent workflows.

Work against the shared fixture until the real catalog is integrated.

Acceptance criteria:

- Mobile and desktop layouts.
- Functional search, category filtering, and issue selection.
- Empty search result state.
- Clear distinction between SF and California law.
- Strong, consistent brand identity.
- No modifications to App.tsx.

---

## Task D — Dynamic questionnaire and action plan UI

Priority: P0

Dependencies: Task A

Owns:

- apps/web/src/features/resolution/**

Implement two reusable components that work for any guided issue in the catalog.

### IntakePage

- Render fields dynamically from Question[].
- Support text, number, date, boolean, and select.
- Boolean questions must allow an unanswered state distinct from false.
- Show contextual help text.
- Validate input and required fields.
- Preserve existing answers when returning from results.
- Include an explicit unsure option where defined by the catalog.
- Provide back and generate-action-plan controls.

### ActionPlanPage

Display:

- Potential applicability and uncertainty.
- Ordered, personalized action steps.
- Interactive evidence checklist.
- Editable letter textarea.
- Copy letter button with feedback.
- Copy action plan button.
- Official citations.
- Escalation resources.
- Edit answers and start-over controls.

Do not independently implement legal rules or letter generation. Render the ActionPlan object supplied by the parent.

Use shared fixtures for development and tests.

Acceptance criteria:

- Questionnaire works for every supported field type.
- Generated plan can be rendered without a backend.
- Letter is editable and copyable.
- Copy has a manual fallback if clipboard access fails.
- Informational and urgent issues are handled safely by the app.
- No modifications to App.tsx or global.css.

---

## Task E — Deterministic action plan and letter engine

Priority: P0

Dependencies: Task A

Owns:

- packages/shared/src/engine/**

Implement pure TypeScript functions:

```ts
generateActionPlan(
  issue: TenantIssue,
  answers: Answers,
): ActionPlan

renderTemplate(
  template: string,
  answers: Answers,
): string
```

### Engine requirements

- Evaluate declarative eligibility conditions.
- Treat unanswered questions as unknown, not false.
- A known exception takes priority over positive eligibility signals.
- Missing eligibility information produces a needs-more-information result.
- Never interpret an absent rule as proof that a protection applies.
- Urgent workflows always prioritize legal assistance.
- Include conditional steps only when all required conditions are satisfied.
- Generate letters using the supplied template and actual user answers.
- Preserve unresolved letter placeholders as human-readable fields for the user to fill in.
- Do not generate unconditional accusations of unlawful conduct.
- Do not invent damages, facts, deadlines, or remedies.
- Suppress inappropriate demand letters when a material exception applies.
- Use local calendar dates when evaluating date-based requirements.

Add focused Vitest coverage for:

- Positive eligibility signals.
- Known exceptions.
- Missing information.
- False and zero values.
- Exact date boundaries.
- Conditional action steps.
- Unresolved template fields.
- Urgent situations.

Acceptance criteria:

- No network calls or third-party libraries.
- All functions are deterministic.
- No issue-specific hardcoding in the engine.
- New legal workflows can be introduced by adding catalog data rather than writing new UI or business logic.

---

## Task F — GitHub Pages deployment

Priority: P0

Dependencies: None; start immediately.

Owns:

- .github/workflows/deploy.yml
- apps/web/vite.config.ts

Configure GitHub Pages deployment via GitHub Actions.

Requirements:

- Trigger on pushes to main and manual workflow dispatch.
- Install the same Node and pnpm versions used by the repository.
- Use pnpm install --frozen-lockfile.
- Build the web application through the existing monorepo commands.
- Upload apps/web/dist as the Pages artifact.
- Deploy using the official GitHub Pages actions.
- Configure the Vite production base path correctly for repository Pages hosting.
- Preserve local base behavior and SESH_SESSION_PORT.
- Do not introduce secrets, services, or runtime environment requirements.
- Ensure images, fonts, and other asset URLs respect the configured base path.

Use hash-based client navigation to avoid GitHub Pages deep-link 404s.

Reference: https://vite.dev/guide/static-deploy.html#github-pages

Manual owner step: Enable GitHub Actions as the Pages deployment source under repository Settings → Pages.

Acceptance criteria:

- Existing scaffold can be deployed before feature integration.
- Final build deploys on merge to main.
- Production assets load under the repository subpath.
- Direct links and page refreshes work.
- Document the deployed URL and any manual setup requirements.

---

## Task G — Integration

Priority: P0

Dependencies: Tasks B–F

Owns:

- apps/web/src/App.tsx
- apps/web/src/lib/routing.ts
- packages/shared/src/index.ts
- Existing scaffold tests that require updating

Merge feature branches and integrate all components.

Suggested navigation:

- `/#/`
- `/#/issues/:id`
- `/#/issues/:id/intake`
- `/#/issues/:id/plan`

Use hash navigation and React state. Do not add a routing dependency unless necessary.

Wire the catalog to DiscoveryPage and IssueDetailPage.

Wire IntakePage submission to generateActionPlan, then render ActionPlanPage.

Handle invalid issue IDs, browser back navigation, direct links, and refreshed result pages without stored answers.

For refreshed result pages, return the user to the relevant intake rather than fabricating previous answers.

Update shared barrel exports to expose the real catalog and engine.

Remove scaffold placeholder content from the production application. Retain useful test fixtures.

Run:

- pnpm format
- pnpm format:check
- pnpm typecheck
- pnpm test
- pnpm build

Resolve integration issues and deploy.

---

## Task H — QA and demo preparation

Priority: P0

Dependencies: Task G

Test three complete user journeys:

### Scenario 1: Unreturned deposit

A tenant moved out more than three weeks ago and has received neither their deposit nor an explanation.

Expected: appropriate potential claim, evidence checklist, refund request letter, and escalation resources.

Also test a tenant who moved out only a few days ago.

### Scenario 2: Removed housing service

A tenant has lost access to parking included in their tenancy and has already notified management.

Expected: conditional explanation of housing service protections, restoration request, and Rent Board guidance where applicable.

### Scenario 3: Unpaid deposit interest

A long-term SF tenant has never knowingly received deposit interest or rent credits.

Expected: relevant eligibility questions, exceptions, and a letter requesting an accounting of unpaid interest.

Also test a deposit held for less than one year and government-subsidized housing.

### Final checks

- Verify each demo workflow against its official sources.
- Verify source URLs and citation accuracy.
- Confirm no secrets or tenant information are exposed.
- Verify mobile layout and keyboard accessibility.
- Verify copy-to-clipboard functionality.
- Verify deployed production site.
- Confirm all root-level checks pass.

Display a clear notice that the application provides AI-assisted legal information, not legal representation or individualized professional legal advice.

## Definition of done

The deployed application allows a San Francisco tenant to discover a relevant protection, understand the conditions under which it may apply, answer questions, and obtain a personalized action plan and editable letter.

Three excellent, accurate workflows are preferable to twenty incomplete ones.

## Stretch goals — only after MVP is deployed

1. Natural-language issue matching.
2. A fourth or fifth complete guided workflow.
3. Verified security deposit interest calculator.
4. Download letter as a text file.
5. Optional live LLM personalization through a separately hosted serverless API.

For a live LLM API, never expose provider credentials in client-side Vite environment variables or the static bundle. Keep the deterministic engine as a fallback.

Do not begin stretch features until the core demo works.

## Parallel coding session protocol

- Start Tasks A and F immediately.
- Merge Task A before branching Tasks B, C, D, and E.
- Each session may modify only its assigned files and colocated tests.
- Do not change shared interfaces without coordinating with the integration lead.
- Do not independently install dependencies or edit lockfiles.
- Use fixtures to test features while parallel branches are incomplete.
- Commit small, focused changes.
- Report tests run, incomplete work, assumptions, and integration requirements.
- Do not wait for unrelated sessions to finish.
- Integration lead owns final wiring and merges.

## Hackathon pitch

Consumer protections exist, but exercising them requires knowing the law, recognizing a violation, and navigating an intimidating legal process.

Rage Against the Landlord uses AI to transform dense legislation into structured, interactive consumer protection workflows.

Rather than simply answering legal questions, we help tenants discover rights they didn't know they had and take concrete action.

San Francisco tenant law is our first use case. The same law-to-workflow architecture can be extended to airline passenger rights, insurance disputes, employment protections, and other consumer rights.

We're not just making the law searchable. We're making it usable.