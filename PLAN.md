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
- Tenant data: answers stay on the tenant's device. A refresh keeps them in the tab (sessionStorage); they go in localStorage only after the tenant taps "Save on this device". Never encode them in the URL hash or query string, and send no analytics or third-party requests. Say on the page where answers are kept, and let the tenant delete them.
- Code conventions: relative imports use explicit `.ts`/`.tsx` extensions; type-only imports use `import type` (verbatimModuleSyntax); components use named exports.
- Code in `packages/shared` (catalog and engine) must not touch `window` or `document`; it has no DOM types.
- Fonts: system font stacks only (e.g. `Impact, 'Arial Narrow Bold', 'Helvetica Neue Condensed', sans-serif` for headings). Icons: inline SVG or Unicode glyphs in a `Record<Category, …>`. No font or icon packages, no Google Fonts.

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
- The name parodies a band. Don't use a raised fist or any logo or artwork resembling the band's.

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
    main.tsx
    styles/
      tokens.css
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

## Workstreams

Two people drive this, one per workstream. Each may run several AI coding sessions inside their workstream.

The shared contract (Task A) is **done and committed on main**: `packages/shared/src/types.ts`, `validate.ts`, `fixtures.ts`, the catalog and engine placeholders, `main.tsx` and `tokens.css`. Both workstreams build against it from the start.

### Workstream 1 — Legal catalog (offline research job)

Turns SF and California tenant law into catalog data at development time. Nothing here runs in the browser except the data it produces.

- Owns Task B (B1 and B2 can run as two parallel AI sessions): `packages/shared/src/catalog/**` and `docs/methodology.md`.
- Verifies sources by hand (`verifiedBy: 'human'`, matching quotes) and works through "Legal points to check".
- Keeps `pnpm test` green: `catalog/catalog.test.ts` runs `validateIssues()` over the real catalog, so broken references fail fast.
- Supervises the app for legal accuracy: reviews the disclaimer, letter templates as rendered, and applicability wording, and owns the legal checks in Task H.
- May contribute elsewhere in the repo when asked by the app workstream, e.g. fixing copy or wording.

### Workstream 2 — App

Builds everything that runs in the browser, using `fixtureIssues` / `fixturePlans` until the real catalog lands.

- Owns Tasks C, D, E, F, G, and H (demo prep and deploy).
- The engine (Task E) is here because it runs at runtime; it implements the algorithm in Task A over whatever the catalog provides.
- Swapping fixtures for the real catalog is one line in App.tsx: `fixtureIssues` → `tenantIssues`.

### Translations

The app supports English plus SF's required languages (`zh-Hant`, `es`, `fil`, `vi`). App text is owned by the app workstream. Legal content translations are optional catalog data owned by the catalog workstream: add them as `TenantIssue.translations[locale]`, keep the English as the source of truth, and set `reviewedBy: 'human'` only after a fluent speaker has checked the legal meaning. Production shows only human-reviewed translations; `validateIssues()` checks translation references. Letters are always sent in English, with a translated copy for the tenant.

### Changing the contract

`types.ts` and `validate.ts` are the hand-off between the two workstreams. Change them only when both people agree, in a small commit of its own on main that updates `fixtures.ts` to match, so both sides pick it up with one rebase.

## Timeline

| Time    | Workstream 1 — Legal catalog                                      | Workstream 2 — App                                |
| ------- | ----------------------------------------------------------------- | ------------------------------------------------- |
| Done    | Task A (shared contract and fixtures) is on main.                 | Task A (shared contract and fixtures) is on main. |
| T+0–40  | B1 deposits + interest, B2 housing services, in parallel.         | C, D, E against fixtures; F deploys the scaffold. |
| T+40–55 | Human verification of sources; Priority 2 entries if time allows. | G wires App.tsx and routing against fixtures.     |
| T+55    | Feature freeze. Catalog merged to main.                           | Feature freeze.                                   |
| T+55–75 | Review rendered letters and wording in the app; fix catalog data. | G swaps in `tenantIssues`, integrates, deploys.   |
| T+75–90 | Legal checks in Task H.                                           | Demo checks in Task H, final deploy.              |

---

## Task A — Shared contracts and fixtures

Status: **Done.** Committed on main. This section documents what's there.

Priority: P0

Dependencies: None

Beyond the items below, Task A also added `packages/shared/src/validate.ts`: `validateIssues(issues)` returns a list of problems (unknown question or source IDs, letter placeholders with no question, missing `tenantName`/`landlordName`/`unitAddress` on guided issues, bad dates, missing quotes). `fixtures.test.ts` and `catalog/catalog.test.ts` run it. Fixtures also export `fixtureAnswers` (partial answers for the guided deposit fixture, with `landlordName` deliberately missing) and the `UNSURE` constant.

Owns:

- packages/shared/src/types.ts
- packages/shared/src/fixtures.ts
- packages/shared/src/index.ts (barrel; nobody else edits it)
- Stub files packages/shared/src/catalog/index.ts and packages/shared/src/engine/index.ts (handed over to Tasks B and E)
- apps/web/src/main.tsx
- apps/web/src/styles/tokens.css (token names; Task C owns their values)
- An empty apps/web/src/styles/global.css (handed over to Task C)

Barrel and stubs: `index.ts` already contains `export * from './catalog/index.ts'` and `export * from './engine/index.ts'`. The stubs are `export const tenantIssues: TenantIssue[] = []` and a `generateActionPlan` / `renderTemplate` that throw `'not implemented'`. Tasks B and E fill in their own folders, so the barrel never needs editing again.

`main.tsx` imports `./styles/tokens.css` and `./styles/global.css`. `tokens.css` defines CSS custom properties for colours, fonts, borders and spacing. Task C sets the values; Task D only uses `var(--…)`.

Keep `greet` and its test, and the scaffold `App.test.tsx`, until Task G replaces them.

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
  verifiedBy: 'human' | 'ai-only';
  quote: string; // short verbatim excerpt from the source supporting the claim
}

export interface Question {
  id: string;
  label: string;
  helpText?: string;
  type: 'text' | 'number' | 'date' | 'boolean' | 'select';
  options?: {
    label: string;
    value: string;
  }[];
  required?: boolean;
  allowUnsure?: boolean;
  affectsEligibility?: boolean;
}

export interface Condition {
  questionId: string;
  operator:
    | 'eq'
    | 'neq'
    | 'gt'
    | 'gte'
    | 'lt'
    | 'lte'
    | 'answered'
    | 'unanswered'
    | 'daysSinceGt'
    | 'daysSinceLte';
  value?: Answer; // for daysSince*: a number of days
}

export interface EligibilityRule {
  conditions: Condition[]; // all must hold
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
  today: string, // 'YYYY-MM-DD', local calendar date
) => ActionPlan;
```

Refine these contracts only if necessary before merging.

Answer rules:

- Date answers are ISO `YYYY-MM-DD` strings. The engine never calls `new Date()`; the app passes `today` in.
- "Unsure" is stored as the string `'unsure'`, and the engine treats it as unanswered.
- An empty text or number input means unanswered: delete the key, never store `''` or `NaN`.

Engine algorithm (Task E implements it; Task B writes data for it):

1. If `workflow === 'urgent'`, return `seek-legal-help`.
2. If any `exception` rule matches, return `exception-identified`.
3. If any `affectsEligibility` question is unanswered or `'unsure'`, return `needs-more-information`.
4. If any `possible` rule matches, return `potentially-applicable`.
5. Otherwise return `needs-more-information`.

Fixtures: `fixtures.ts` exports `fixtureIssues: TenantIssue[]` with at least 4 issues across at least 3 categories:

- one guided issue that uses every question type, `allowUnsure`, a `daysSince*` rule, and a `{{placeholder}}` with no matching answer;
- one informational issue;
- one urgent issue;
- at least one SF issue and one CA issue.

It also exports `fixturePlans: Record<ActionPlan['applicability'], ActionPlan>`. Mark fixtures clearly as fake, and never ship them in the production app.

Define template syntax as `{{questionId}}`. `{{today}}` is reserved for the current date.

Establish frontend component interfaces. Each feature exports its component as a named export from `features/<x>/<Name>.tsx` with exactly these props. Define each props interface in that file, not in `@ratl/shared`.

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

- Shared contracts, fixtures and the catalog/engine stubs are exported through @ratl/shared.
- Fixtures compile under strict TypeScript.
- The app still builds and runs with `main.tsx`, `tokens.css` and `global.css` in place.
- All existing tests pass.
- Feature agents can implement against contracts and fixtures without waiting for the legal catalog or engine.
- Freeze the interfaces after merging unless integration reveals a blocker.

---

## Task B — AI-powered legal catalog

Priority: P0

Dependencies: Task A

This is the core AI research component. It is split across two parallel sessions so it doesn't become the bottleneck:

- **B1** owns `packages/shared/src/catalog/deposits.ts`: workflows 1 (§1950.5) and 3 (Chapter 49 interest).
- **B2** owns `packages/shared/src/catalog/housingServices.ts` (workflow 2, §10.10) and `docs/methodology.md`.
- `catalog/index.ts` concatenates every catalog file into `tenantIssues`. It already exists (empty) from Task A. B1 adds the imports for both `deposits.ts` and `housingServices.ts` at the start, so B2 never edits it.
- Each session adds Priority 2 entries (in `rent.ts`, `repairs.ts`, `privacy.ts`, `harassment.ts`; claim one before starting it) only after its guided workflows pass verification.

Research sessions need web fetch access. Without it the agent will cite from memory, which is the main way fake citations get in.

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
- Do not recommend withholding rent or deducting repair costs from rent, and do not describe either as illegal: both are lawful in narrow cases. Refer the tenant to a tenant counselor. Never recommend ignoring eviction notices.
- Urgent eviction, lockout, and dangerous housing situations should prioritize qualified local assistance.
- Every guided issue includes the questions `tenantName`, `landlordName` and `unitAddress` (not marked `affectsEligibility`), so letters can be filled in.
- Mark every question that decides eligibility with `affectsEligibility: true`.

### Legal points to check against the primary text

These came up in review. Check each one against the law's actual text before encoding it; don't add them from this list.

- **Excessive security deposit:** recent law (AB 12, Civ. Code §1950.5(c)) limits deposits to about one month's rent, with an exception for small landlords. Confirm the cap, the effective date and the exception.
- **Deposit return:** confirm what the 21-day deadline runs from (the plan assumes move-out) and whether a mailed refund counts. Ask for "date you moved out and returned keys" and "has anything been received". Check whether newer law (AB 2801) adds move-in/move-out photo requirements for the evidence checklist. Describe any bad-faith penalty as "a court may award", never as an entitlement.
- **§10.10 decreased services:** Rent Ordinance coverage depends on unit type and building age, so add a coverage question marked `affectsEligibility`. Confirm from Rules §10.10 whether coverage is required to petition, and whether the tenant must notify the landlord first.
- **Chapter 49 interest:** treat the "government-subsidized housing" exception and the "deposit held at least one year" condition as claims to verify in §49.1–49.5. The Rent Board sets the rate each year and it is often small, so the letter asks for an accounting and doesn't suggest a dollar amount.
- **Excessive rent increase:** the SF Rent Ordinance and the state cap (AB 1482) are separate regimes and easy to misstate. Keep this informational only, with no rules.

Document the AI-assisted source-to-workflow extraction process in docs/methodology.md, including a reusable extraction prompt and verification checklist.

Acceptance criteria:

- Three complete, verified guided workflows.
- Target 3 guided + 3–5 informational/urgent issues. Add more only after T+55, and only if they are verified.
- Guided workflows ship only with `verifiedBy: 'human'` on every source: a human opens each URL and matches the quote. Issues with any `ai-only` source are hidden in production.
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
- The values in apps/web/src/styles/tokens.css (not the token names; those are set by Task A)
- apps/web/src/features/discovery/**

Implement the primary visual experience and the design token values.

### Homepage

- Rage Against the Landlord branding.
- Prominent tagline.
- San Francisco jurisdiction indicator.
- Search input: "What's your landlord doing?"
- Category cards with icons and issue counts.
- Featured rights section highlighting lesser-known protections.
- Search results and category filtering.
- Footer linking to the methodology on GitHub (`https://github.com/sumanvyj/rage-against-the-landlord/blob/main/docs/methodology.md`; `docs/` is not part of the Vite build) and showing the disclaimer below.

Disclaimer text (also used by Task D): "Rage Against the Landlord provides AI-assisted legal information, not legal advice or representation. Laws change; verify with the linked sources or a tenant counselor. Sources checked on {checkedOn}."

Implement search using normalized titles, summaries, and keywords. No external search service or LLM necessary.

### Issue detail page

Display:

- Issue title phrased the way a tenant would describe it (e.g. "My landlord kept my deposit"). English only.
- Plain-English summary.
- Eligibility and exceptions.
- Relevant legal citations.
- Primary CTA: "Build your case" for guided workflows.
- For informational and urgent workflows, render `actionSteps`, `evidenceChecklist` and `escalationResources` directly on this page (they have no intake or plan pages).
- Urgent issues show legal-help resources above the fold.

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
- Show an explicit "Not sure" option for questions with `allowUnsure`; store it as `'unsure'`.
- Empty text or number inputs mean unanswered: delete the key, never store `''` or `NaN`.
- Note that answers stay on the device and can be deleted.
- Provide back and generate-action-plan controls.

### ActionPlanPage

Display:

- Potential applicability and uncertainty.
- Ordered, personalized action steps.
- Interactive evidence checklist.
- The disclaimer from Task C, shown above the letter.
- Editable letter textarea.
- Copy letter button with feedback.
- Copy action plan button.
- Official citations.
- Escalation resources.
- Edit answers and start-over controls.

Do not independently implement legal rules or letter generation. Render the ActionPlan object supplied by the parent.

Use shared fixtures (`fixtureIssues`, `fixturePlans`) for development and tests. Style with the `var(--…)` tokens from `tokens.css`; don't wait for Task C's values.

Acceptance criteria:

- Questionnaire works for every supported field type.
- Every applicability state in `fixturePlans` renders correctly.
- Generated plan can be rendered without a backend.
- Letter is editable and copyable.
- Copy uses `navigator.clipboard`. If that fails, select the textarea contents and show "Press Ctrl/Cmd+C". Don't use `document.execCommand`.
- No modifications to App.tsx, global.css or tokens.css.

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
  today: string, // 'YYYY-MM-DD'
): ActionPlan

renderTemplate(
  template: string,
  answers: Answers,
  questions: Question[],
  today: string,
): string
```

Implement the engine algorithm defined in Task A.

Template rendering:

- An unresolved token renders as `[<Question.label>]`, e.g. `[Landlord name]`.
- `{{today}}` renders the `today` argument.
- Questions whose `id` ends in `Amount` render as USD, e.g. `$2,500.00`.
- Insert nothing into the letter beyond the template; the disclaimer is shown by the UI, not inside the letter.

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

Add focused Vitest coverage in `packages/shared/src/engine/*.test.ts` for:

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
- Use `actions/setup-node` with `node-version-file: .node-version` (Node 26) and `pnpm/action-setup`, which reads `packageManager` (pnpm 12). Do not change these pins in a feature branch, and do not let CI rewrite the lockfile.
- Use pnpm install --frozen-lockfile.
- Build the web application through the existing monorepo commands.
- Upload apps/web/dist as the Pages artifact.
- Deploy using the official GitHub Pages actions.
- Set `base: './'` in `vite.config.ts`. With hash routing the app is always served from `index.html`, so relative asset paths work both under `/rage-against-the-landlord/` and locally.
- Preserve SESH_SESSION_PORT behavior.
- Do not introduce secrets, services, or runtime environment requirements.
- Reference public assets with `import.meta.env.BASE_URL`, never a leading `/`.

Use hash-based client navigation to avoid GitHub Pages deep-link 404s.

Reference: https://vite.dev/guide/static-deploy.html#github-pages

Manual owner steps:

- The repository is currently private. GitHub Pages on a private repository needs a paid plan, so either confirm the plan or make the repository public before T+15.
- Enable GitHub Actions as the Pages deployment source under repository Settings → Pages.

Acceptance criteria:

- Existing scaffold can be deployed before feature integration.
- Final build deploys on merge to main.
- The built scaffold loads at the Pages subpath with all assets. (Hash deep links depend on Task G's routing and are verified in Task H.)
- Document the deployed URL and any manual setup requirements.

---

## Task G — Integration

Priority: P0

Dependencies: Task A to start (at T+30, against fixtures); Tasks B–F to finish.

Owns:

- apps/web/src/App.tsx
- apps/web/src/lib/routing.ts
- Existing scaffold tests that require updating (including removing `greet` and its test)

Merge feature branches and integrate all components.

Suggested navigation:

- `/#/`
- `/#/issues/:id`
- `/#/issues/:id/intake`
- `/#/issues/:id/plan`

Use hash navigation and React state. Do not add a routing dependency unless necessary.

Only `workflow: 'guided'` issues have intake and plan routes. For other issues, `/#/issues/:id/intake` and `/#/issues/:id/plan` redirect to the detail page.

Pass today's local date (`YYYY-MM-DD`) into `generateActionPlan`.

Wire the catalog to DiscoveryPage and IssueDetailPage.

Wire IntakePage submission to generateActionPlan, then render ActionPlanPage.

Handle invalid issue IDs, browser back navigation, direct links, and refreshed result pages without stored answers.

For refreshed result pages, return the user to the relevant intake rather than fabricating previous answers.

The shared barrel already exports the catalog and engine (Task A), so no barrel changes are needed. Hide issues with any `ai-only` source in production.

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

A tenant moved out 22 or more days ago and has received neither their deposit nor an explanation.

Expected: appropriate potential claim, evidence checklist, refund request letter, and escalation resources.

Also test a tenant who moved out only a few days ago, and the boundary: exactly 21 days vs 22 days since move-out.

### Scenario 2: Removed housing service

A tenant has lost access to parking included in their tenancy and has already notified management.

Expected: conditional explanation of housing service protections, restoration request, and Rent Board guidance where applicable.

### Scenario 3: Unpaid deposit interest

A long-term SF tenant has never knowingly received deposit interest or rent credits.

Expected: relevant eligibility questions, exceptions, and a letter requesting an accounting of unpaid interest.

Also test whichever exceptions Task B verified in Chapter 49 (the plan assumes a deposit held less than one year and government-subsidized housing).

### Final checks

- Verify each demo workflow against its official sources.
- Verify source URLs and citation accuracy.
- Confirm no secrets or tenant information are exposed.
- Verify mobile layout and keyboard accessibility.
- Verify copy-to-clipboard functionality.
- Verify deployed production site.
- Confirm all root-level checks pass.
- Verify hash deep links and page refreshes on the deployed site.
- Confirm the disclaimer (built in Tasks C and D) appears in the footer and above every letter.
- Confirm answers reach localStorage only after "Save on this device", never the URL, and that deleting clears both stores.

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

- Follow the Timeline above. Task A is already on main; branch every session from main.
- Each session may modify only its assigned files and colocated tests.
- Do not change `types.ts` or `validate.ts` without agreement from both workstreams (see "Changing the contract").
- Do not independently install dependencies or edit lockfiles.
- Use fixtures to test features while parallel branches are incomplete.
- Commit small, focused changes.
- Run `pnpm format` before every commit, so integration doesn't inherit formatting noise.
- Report tests run, incomplete work, assumptions, and integration requirements.
- Do not wait for unrelated sessions to finish.
- The app workstream owns final wiring, merges and deploys. The catalog workstream merges its own `catalog/**` changes to main once `pnpm test` passes.

## Hackathon pitch

Consumer protections exist, but exercising them requires knowing the law, recognizing a violation, and navigating an intimidating legal process.

Rage Against the Landlord uses AI to transform dense legislation into structured, interactive consumer protection workflows.

Rather than simply answering legal questions, we help tenants discover rights they didn't know they had and take concrete action.

San Francisco tenant law is our first use case. The same law-to-workflow architecture can be extended to airline passenger rights, insurance disputes, employment protections, and other consumer rights.

We're not just making the law searchable. We're making it usable.
