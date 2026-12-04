import { useEffect, useMemo } from 'react';
import {
  buildTimeline,
  generateActionPlan,
  tenantIssues,
  type Answers,
  type TenantIssue,
} from '@ratl/shared';
import { DiscoveryPage } from './features/discovery/DiscoveryPage.tsx';
import { IssueDetailPage } from './features/discovery/IssueDetailPage.tsx';
import { contentLang } from './features/discovery/IssueDetailPage.tsx';
import { ContentNotice, Layout } from './features/discovery/Layout.tsx';
import { CaseTimeline } from './features/reader/CaseTimeline.tsx';
import { ComplaintBox } from './features/reader/ComplaintBox.tsx';
import {
  MissingQuestions,
  oneTapQuestions,
} from './features/reader/MissingQuestions.tsx';
import { ActionPlanPage } from './features/resolution/ActionPlanPage.tsx';
import { IntakePage } from './features/resolution/IntakePage.tsx';
import { SavedBar } from './features/saved/SavedBar.tsx';
import { SavePrompt } from './features/saved/SavePrompt.tsx';
import { CaseNav, SavedCases } from './features/saved/SavedCases.tsx';
import {
  issueIdOf,
  newCaseId,
  sameCase,
  useSaved,
  type Saved,
} from './features/saved/useSaved.ts';
import { useI18n } from './i18n/I18nProvider.tsx';
import {
  localizeExplanation,
  localizeIssue,
  type LocalizedIssue,
} from './i18n/localizeIssue.ts';
import { SHOW_DRAFTS, visibleIssues } from './lib/catalog.ts';
import {
  hrefFor,
  navigate,
  todayLocal,
  useRoute,
  type Route,
} from './lib/routing.ts';

// Drafts (unverified sources) are shown, labelled, in development and while
// SHOW_DRAFTS is on; otherwise only issues a person has verified.
const INCLUDE_DRAFTS = import.meta.env.DEV || SHOW_DRAFTS;
const ISSUES: TenantIssue[] = visibleIssues(tenantIssues, INCLUDE_DRAFTS);

// Unreviewed (AI-only) translations follow the same rule, with a warning.
const SHOW_UNREVIEWED = INCLUDE_DRAFTS;

export interface AppProps {
  issues?: TenantIssue[];
}

export function App({ issues = ISSUES }: AppProps) {
  const route = useRoute();
  // Kept on the tenant's device only. See useSaved.
  const store = useSaved();
  const { answers: answersByIssue, fromLetter, complaint } = store.saved;
  type Change<T> = (prev: T) => T;
  const setAnswersByIssue = (change: Change<Saved['answers']>) =>
    store.setPart('answers', change);
  const setFromLetter = (change: Change<Saved['fromLetter']>) =>
    store.setPart('fromLetter', change);
  const { t, locale } = useI18n();
  const localized = useMemo(
    () =>
      new Map(
        issues.map((i) => [i.id, localizeIssue(i, locale, SHOW_UNREVIEWED)]),
      ),
    [issues, locale],
  );

  // On the question and plan pages, the route's id is a case id.
  const caseId = 'id' in route ? route.id : '';
  const issue = issues.find((i) => i.id === issueIdOf(caseId));
  const answers = issue ? answersByIssue[caseId] : undefined;

  const redirect = redirectFor(route, issue, answers);
  const redirectHref = redirect && hrefFor(redirect);
  useEffect(() => {
    if (redirect) navigate(redirect, { replace: true });
    // Re-run only when the target changes, not on every new route object.
  }, [redirectHref]);

  // With only its homepage text translated, a guide stays in English.
  const local = issue && localized.get(issue.id);
  const view: LocalizedIssue | undefined =
    issue && local?.translation && !local.translation.summary
      ? { issue, status: 'english-fallback' }
      : local;

  // The letter to send is always rendered from the English issue; everything
  // else (and the letter's translated copy) from the localized one.
  const plan = useMemo(() => {
    if (route.name !== 'plan' || !issue || !view || !answers) return;
    const today = todayLocal();
    const english = generateActionPlan(issue, answers, today);
    const shown = generateActionPlan(view.issue, answers, today);
    const translatedLetter =
      view.status !== 'source' && view.translation?.letterTemplate
        ? shown.letter
        : undefined;
    return {
      plan: {
        ...shown,
        explanation: shown.explanation.map((line) =>
          localizeExplanation(line, view.issue, answers, t),
        ),
        letter: english.letter,
      },
      translatedLetter,
    };
  }, [route.name, issue, view, answers, t]);

  let page;
  if (redirect) {
    page = null;
  } else if (route.name === 'home') {
    page = (
      <DiscoveryPage
        issues={issues.map((i) => localized.get(i.id)?.issue ?? i)}
        onSelectIssue={(id) => navigate({ name: 'issue', id })}
        start={
          <>
            {[...localized.values()].some((l) => l.status === 'unreviewed') && (
              <ContentNotice status="unreviewed" />
            )}
            <SavedCases
              issues={issues.map((i) => localized.get(i.id)?.issue ?? i)}
              store={store}
              today={todayLocal()}
            />
            {store.isEmpty && <SavedBar store={store} />}
            <ComplaintBox
              issues={issues}
              text={complaint}
              setText={(change) => store.setPart('complaint', change)}
              titleOf={(i) => localized.get(i.id)?.issue.title ?? i.title}
              onChoose={({ id, workflow }, found) => {
                if (workflow !== 'guided')
                  return navigate({ name: 'issue', id });
                const existing = sameCase(id, store.saved);
                if (existing) return navigate({ name: 'plan', id: existing });
                const next = newCaseId(id, store.saved);
                setAnswersByIssue((prev) => ({ ...prev, [next]: found }));
                setFromLetter((prev) => ({
                  ...prev,
                  [next]: Object.keys(found),
                }));
                store.setPart('started', (prev) => ({
                  ...prev,
                  [next]: complaint,
                }));
                navigate({ name: 'plan', id: next });
              }}
            />
            {!store.isEmpty && <SavedBar store={store} />}
          </>
        }
      />
    );
  } else if (!issue || !view) {
    page = <NotFound />;
  } else if (route.name === 'issue') {
    page = (
      <IssueDetailPage
        issue={view.issue}
        contentStatus={view.status}
        onBack={() => navigate({ name: 'home' })}
        onStart={() =>
          navigate({ name: 'intake', id: newCaseId(issue.id, store.saved) })
        }
      />
    );
  } else if (route.name === 'intake') {
    page = (
      <IntakePage
        key={caseId}
        issue={view.issue}
        contentStatus={view.status}
        initialAnswers={answers ?? {}}
        initialFromLetter={fromLetter[caseId]}
        englishQuestions={issue.questions}
        onBack={() => navigate({ name: 'issue', id: issue.id })}
        onChange={(next, letter) => {
          // Until something is answered there is no case to keep.
          if (!answers && Object.keys(next).length === 0) return;
          setAnswersByIssue((prev) => ({ ...prev, [caseId]: next }));
          setFromLetter((prev) => ({ ...prev, [caseId]: letter }));
        }}
        onSubmit={(next) => {
          setAnswersByIssue((prev) => ({ ...prev, [caseId]: next }));
          navigate({ name: 'plan', id: caseId });
        }}
      />
    );
  } else if (plan && answers) {
    const timeline = buildTimeline(view.issue, answers, todayLocal());
    const missing =
      plan.plan.applicability === 'needs-more-information'
        ? oneTapQuestions(view.issue.questions, answers)
        : [];
    // The letter states facts the tenant hasn't confirmed until these are answered.
    const ready = missing.length === 0;
    page = (
      <ActionPlanPage
        key={caseId}
        timeline={
          <>
            {timeline && (
              <CaseTimeline timeline={timeline} today={todayLocal()} />
            )}
            <MissingQuestions
              questions={missing}
              lang={contentLang(view.status)}
              onAnswer={(id, value) =>
                setAnswersByIssue((prev) => ({
                  ...prev,
                  [caseId]: { ...prev[caseId], [id]: value },
                }))
              }
            />
          </>
        }
        issue={view.issue}
        plan={ready ? plan.plan : { ...plan.plan, letter: undefined }}
        letterTranslation={plan.translatedLetter}
        contentStatus={view.status}
        onBack={() => navigate({ name: 'intake', id: caseId })}
        onRestart={() => {
          if (!window.confirm(t.saved.confirmCase)) return;
          store.removeCase(caseId);
          // Replace: the plan must not redirect to its questions first.
          navigate({ name: 'home' }, { replace: true });
        }}
      />
    );
  } else {
    page = null;
  }

  return (
    <Layout>
      {route.name !== 'home' && <CaseNav store={store} />}
      {page}
      {plan && <SavePrompt store={store} />}
      {route.name !== 'home' && <SavedBar store={store} />}
    </Layout>
  );
}

/**
 * Intake and plan routes exist only for guided issues, and a plan needs
 * answers, so send the user back a step.
 */
function redirectFor(
  route: Route,
  issue: TenantIssue | undefined,
  answers: Answers | undefined,
): Route | undefined {
  if (!issue || (route.name !== 'intake' && route.name !== 'plan')) return;
  if (issue.workflow !== 'guided') return { name: 'issue', id: issue.id };
  if (route.name === 'plan' && !answers)
    return { name: 'intake', id: route.id };
  return;
}

function NotFound() {
  const { t } = useI18n();
  return (
    <div>
      <h1 className="page-title">{t.notFound.title}</h1>
      <p>{t.notFound.text}</p>
      <a className="button" href="#/">
        {t.notFound.link}
      </a>
    </div>
  );
}
