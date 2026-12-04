# Rage Against the Landlord

**Your landlord has lawyers. You have us.**

A tenant rights portal for San Francisco. It turns local and California tenant law into guided workflows: find the problem you're having, see what the law says and when it applies, answer a few questions, and get a personalized action plan with a letter to your landlord.

**Live site:** https://sumanvyj.github.io/rage-against-the-landlord/

> [!IMPORTANT]
> For the hackathon demo, the site shows **draft** legal guides whose sources a person hasn't verified yet. Each of those guides and plans says so at the top. To show only verified content, set `SHOW_DRAFTS` to `false` in [`apps/web/src/lib/catalog.ts`](apps/web/src/lib/catalog.ts).

> [!NOTE]
> Rage Against the Landlord provides AI-assisted legal information, not legal advice or representation. Laws change; verify with the linked sources or a tenant counselor.

## How it works

1. **Discover.** Search ("What's your landlord doing?") or browse by category.
2. **Understand.** Each issue explains your rights in plain English, with eligibility, exceptions and official citations.
3. **Build your case.** For guided issues, answer a short questionnaire.
4. **Act.** Get an action plan: whether the protection may apply, next steps, an evidence checklist, an editable letter to your landlord and where to get help.

It's a fully static site with no backend, accounts or analytics. **Your answers never leave your device.** A refresh keeps them in the tab, and they are saved for later only if you ask. You can delete them at any time.

Under the hood, legal knowledge is **data, not code**:

```
 Legal research (dev time, AI-assisted + human-verified)
            │
            ▼
 Catalog: TenantIssue[]  ──►  Engine: generateActionPlan()  ──►  UI
 (questions, rules,           (pure, deterministic; no           (React)
  steps, letter templates,     issue-specific logic)
  cited sources)
```

Adding a new legal workflow means adding catalog data, not writing new UI or logic.

## Languages

The app is available in English and San Francisco's required languages under its Language Access Ordinance: **中文** (Traditional Chinese), **Español**, **Filipino** and **Tiếng Việt**. It picks the browser's language and offers a switcher in the header. Only the language choice is remembered; answers never are.

- **App text** lives in [`apps/web/src/i18n/messages/`](apps/web/src/i18n/messages). `en.ts` is the source; the other languages are type-checked against it, so a missing string fails `pnpm typecheck`. They are AI translations pending native-speaker review.
- **Legal content** can carry translations in the catalog (`TenantIssue.translations`), each marked `reviewedBy: 'human' | 'ai-only'`. Unreviewed translations are shown with a warning while `SHOW_DRAFTS` is on, and hidden otherwise (the legal text then appears in English with a notice). Rules and answers are the same in every language.
- **Letters** stay in English, because landlords, courts and the Rent Board work in English. A translated copy is shown so the tenant knows what they're sending.

## Getting started

You'll need **Node 26** (pinned in [`.node-version`](.node-version)) and **pnpm 12** (pinned in `packageManager`). Any version manager that reads those works, e.g. nub, fnm, mise or Volta.

```sh
pnpm install
pnpm dev
```

The dev server runs on `$SESH_SESSION_PORT` when set (see [Sesh](#working-with-sesh)), otherwise on http://localhost:5173.

### Commands

Run from the repo root. Each runs across all packages via [Turborepo](https://turborepo.com).

| Command             | What it does                        |
| ------------------- | ----------------------------------- |
| `pnpm dev`          | Start the Vite dev server           |
| `pnpm build`        | Production build to `apps/web/dist` |
| `pnpm test`         | Run all Vitest suites               |
| `pnpm typecheck`    | Type-check every package            |
| `pnpm format`       | Format everything with Prettier     |
| `pnpm format:check` | Check formatting without writing    |

## Project layout

```
apps/web/                    Vite + React app (@ratl/web)
  src/App.tsx                Routing and wiring
  src/features/discovery/    Homepage, search, issue pages, header/footer
  src/features/resolution/   Questionnaire and action plan
  src/i18n/                  UI translations and catalog localization
  src/lib/                   Hash routing, disclaimer
  src/styles/                Design tokens and global styles

packages/shared/             Shared TypeScript (@ratl/shared), no build step
  src/types.ts               The contract: issues, questions, rules, plans
  src/validate.ts            validateIssues(): catches broken catalog references
  src/fixtures.ts            Fake data for development and tests
  src/catalog/               The legal catalog (real data goes here)
  src/engine/                generateActionPlan() and renderTemplate()

PLAN.md                      MVP plan, task breakdown and ownership
.github/workflows/deploy.yml Build, test and deploy to GitHub Pages
.sesh/config.json            Worktree setup for Sesh
```

## Tech stack

- **TypeScript 7** in strict mode, with `noUncheckedIndexedAccess` and `verbatimModuleSyntax`
- **React 19** and **Vite 8**, with hash routing and no router dependency
- **Vitest 5** with jsdom and Testing Library
- **pnpm 12** workspaces and **Turborepo 2**
- **Prettier** with single quotes
- **GitHub Pages**, deployed by GitHub Actions

## Workstreams

Two workstreams build this in parallel. The full plan is in [PLAN.md](PLAN.md).

- **Legal catalog.** Researches SF and California tenant law and turns it into catalog data in `packages/shared/src/catalog/`. Every source is human-verified against a quote from the law before it ships.
- **App.** Builds the UI, engine and deployment against the fixtures, then switches to the real catalog.

The hand-off between them is [`types.ts`](packages/shared/src/types.ts) and [`validate.ts`](packages/shared/src/validate.ts). Change those only when both workstreams agree.

## Contributing

- Branch from `main`, and run `pnpm format`, `pnpm typecheck` and `pnpm test` before you push.
- Relative imports use explicit `.ts`/`.tsx` extensions, type-only imports use `import type`, and components use named exports.
- No new runtime dependencies, external requests or analytics without discussion.
- Legal content: every claim needs an official source, and nothing is invented (deadlines, remedies or citations). See the research rules in [PLAN.md](PLAN.md).

## Deployment

Every push to `main` runs [`deploy.yml`](.github/workflows/deploy.yml): install, typecheck, test, build, then publish `apps/web/dist` to GitHub Pages. Vite uses `base: './'` and the app uses hash routes (`#/issues/<id>`), so deep links work under the repo subpath.

## Working with Sesh

[`.sesh/config.json`](.sesh/config.json) lets Sesh run each coding session in its own git worktree. A new worktree installs dependencies with a frozen lockfile and copies in `.env` files if they exist. Each session gets its own dev server port.
