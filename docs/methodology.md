# Methodology: from law to workflow

Rage Against the Landlord turns San Francisco and California tenant law into structured, interactive workflows. AI does the reading and drafting at development time; people check every quote; and the app itself runs a small, deterministic rules engine in the browser. No AI runs when you use the site, and nothing you type leaves your device.

This page explains how a catalog entry is made, how it is checked, and what its limits are.

## 1. Pipeline

```text
official source  ──►  AI-assisted extraction  ──►  TenantIssue (TypeScript data)
 (statute, rules,       (prompt below)               packages/shared/src/catalog/
  agency guidance)                                         │
        ▲                                                  ▼
        └──── human verification (open URL, match quote) ◄─ validateIssues() in CI
                                                           │
                                                           ▼
                                              browser: generateActionPlan()
                                              (pure function, no network)
```

1. **Collect sources.** Only official, current government sources: California Legislative Information (leginfo.legislature.ca.gov), the San Francisco codes on American Legal Publishing (codelibrary.amlegal.com), the SF Rent Board (sf.gov), the California Attorney General (oag.ca.gov) and California Courts Self-Help (selfhelp.courts.ca.gov). The agent must read the page itself, not search snippets, and record the date it read it.
2. **Extract.** An AI agent reads the full text and fills in a `TenantIssue` (see `packages/shared/src/types.ts`): plain-English summary, eligibility, exceptions, intake questions, declarative eligibility rules, conditional action steps, an evidence checklist, a letter template and escalation resources. Each material claim is tied to a `LegalSource` with a short verbatim `quote`.
3. **Validate.** `validateIssues()` runs in `pnpm test` and fails on broken references: unknown question or source IDs, letter placeholders with no question, missing letter fields, bad dates, empty quotes or non-HTTPS URLs.
4. **Verify by hand.** A person opens every source URL and checks that the quote appears verbatim and supports the claim it is attached to. Only then is the source marked `verifiedBy: 'human'`. Issues with any `ai-only` source are hidden in production.
5. **Run.** In the browser, `generateActionPlan(issue, answers, today)` evaluates the rules. Exceptions win over positive signals; missing answers produce "needs more information"; urgent issues always point to legal help first. Letters are filled in from the template and the tenant's own answers, and unanswered fields stay as visible `[Field name]` placeholders.

## 2. Rules for the content

- Every material legal claim has an official source with a verbatim quote.
- No invented deadlines, remedies, citations or dollar amounts. If a claim cannot be verified, it is left out.
- A statutory deadline is never confused with a suggested response date. Letters ask for a reply "within 14 days" as a courtesy and say nothing about that being the law.
- Penalties are described as what a court _may_ award, never as an entitlement.
- No eligibility is assumed. If a fact decides eligibility, the intake asks for it (`affectsEligibility: true`) and "Not sure" leads to "needs more information", not a guess.
- We never recommend withholding rent, repair-and-deduct, or ignoring an eviction notice, and we don't call the first two illegal (both are lawful in narrow cases). We refer tenants to a tenant counselor.
- Eviction, lockout and dangerous-housing situations use the `urgent` workflow, which puts qualified local help first.
- Legal content and letters are calm, precise and factual, even where the brand is not.

## 3. Reusable extraction prompt

Use this with an agent that can fetch web pages. Without page access the agent will cite from memory, which is how fake citations get in.

```text
You are extracting one tenant-protection workflow for a static legal-information
app. Output a single TypeScript object matching the TenantIssue interface below.

Issue: <plain-English description, e.g. "Landlord has not returned my deposit">
Jurisdiction: <SF | CA>
Primary sources to read in full (fetch each page; do not rely on memory or
search snippets):
  - <statute / ordinance URL>
  - <rules or regulations URL>
  - <agency guidance URL>

<paste the TenantIssue, Question, Condition, EligibilityRule, ActionStep and
LegalSource interfaces from packages/shared/src/types.ts>

Requirements:
1. Every LegalSource.quote is copied character-for-character from the fetched
   page (under ~40 words). Record the exact URL and today's date as checkedOn.
   Set verifiedBy: 'ai-only'. If you could not fetch a page, say so and omit
   claims that depend on it.
2. Do not state any deadline, dollar amount, penalty or remedy that is not in a
   quote you recorded. Describe penalties as what a court "may award".
3. Distinguish statutory deadlines from suggested response dates.
4. Include questions tenantName, landlordName and unitAddress (not
   affectsEligibility). Mark every question that decides eligibility with
   affectsEligibility: true. Offer allowUnsure where a tenant may not know.
5. Write eligibilityRules so that known exceptions use outcome 'exception',
   clear positive cases use 'possible', and borderline cases use 'uncertain'.
   Never write a rule that treats a missing answer as false.
6. Gate action steps with `when` conditions. Every step cites sourceIds.
7. The letterTemplate uses {{questionId}} placeholders and {{today}}. It asks;
   it does not accuse the landlord of breaking the law or threaten penalties.
8. Do not recommend withholding rent, repair-and-deduct, or ignoring notices.
9. After the object, list: (a) every claim you left out because you could not
   verify it, and (b) open legal questions a human should check.
```

## 4. Verification checklist

For each issue, before setting any source to `verifiedBy: 'human'`:

- [ ] Open every source URL in a browser. It loads, is an official government page, and is the current version.
- [ ] The `quote` appears on the page verbatim (search for it).
- [ ] The quote actually supports the step, rule or sentence that cites it.
- [ ] The citation (code and section) matches the page.
- [ ] `checkedOn` is the date you checked.
- [ ] Every deadline, dollar figure and remedy in the summary, steps and letter is backed by a quote.
- [ ] Exceptions in the law are reflected either as `exception` rules or in the `exceptions` list.
- [ ] Every eligibility-deciding question has `affectsEligibility: true`.
- [ ] Render the letter in the app with a full set of answers and with missing answers. It reads as calm, factual and polite, and leaves no unexplained placeholders.
- [ ] Run the three Task H scenarios and the date boundaries (e.g. exactly 21 vs 22 days).
- [ ] `pnpm test` passes.

## 5. Known limitations

- This is legal information, not legal advice. Laws change, and individual facts matter.
- Coverage is limited to the issues in the catalog. Absence of an issue does not mean no protection exists.
- Rent-control coverage in San Francisco depends on building age, unit type and other facts that tenants often cannot confirm. The app asks rather than assumes and points to the Rent Board and tenant counselors.
- The app does not calculate deposit interest. The Rent Board publishes the rate each year; landlords may deduct part of the Rent Board fee, and historical rates vary.
- Some primary-source sites block automated access. Where an agency summary was used instead of the statute text, the citation says so, and the entry stays hidden until a human has verified it.
- San Francisco code text comes from American Legal Publishing (codelibrary.amlegal.com), which notes that its online code is not the official copy. Citations give the section; check the version label on the page when verifying.

## 6. Notes on quoting

- Statute text was copied from the page in a browser. Non-breaking spaces (which leginfo and amlegal put after enumerators like "(a)") were turned into normal spaces; nothing else was changed. Browser find-in-page matches either, so verifiers can search for the quote as written.
- Typos in the official text are kept verbatim (for example, S.F. Admin. Code § 49.2(b) reads "ether" for "either"). Where possible, quotes are chosen to avoid them rather than adding "[sic]".
