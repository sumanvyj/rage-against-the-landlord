import { useEffect, useMemo, useState } from 'react';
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
import { Layout } from './features/discovery/Layout.tsx';
import { CaseTimeline } from './features/reader/CaseTimeline.tsx';
import { ComplaintBox } from './features/reader/ComplaintBox.tsx';
import {
  MissingQuestions,
  oneTapQuestions,
} from './features/reader/MissingQuestions.tsx';
import { ActionPlanPage } from './features/resolution/ActionPlanPage.tsx';
import { IntakePage } from './features/resolution/IntakePage.tsx';
import { useI18n } from './i18n/I18nProvider.tsx';
import { localizeExplanation, localizeIssue } from './i18n/localizeIssue.ts';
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
  const { t, locale } = useI18n();
  const localized = useMemo(
    () =>
      new Map(
        issues.map((i) => [i.id, localizeIssue(i, locale, SHOW_UNREVIEWED)]),
      ),
    [issues, locale],
  );
  // Answers live only in memory, keyed by issue id. Never persisted.
  const [answersByIssue, setAnswersByIssue] = useState<Record<string, Answers>>(
    {},
  );

  const [fromLetter, setFromLetter] = useState<Record<string, string[]>>({});

  const issue =
    'id' in route ? issues.find((i) => i.id === route.id) : undefined;
  const answers = issue ? answersByIssue[issue.id] : undefined;

  const redirect = redirectFor(route, issue, answers);
  const redirectHref = redirect && hrefFor(redirect);
  useEffect(() => {
    if (redirect) navigate(redirect, { replace: true });
    // Re-run only when the target changes, not on every new route object.
  }, [redirectHref]);

  const view = issue ? localized.get(issue.id) : undefined;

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
          <ComplaintBox
            issues={issues}
            titleOf={(i) => localized.get(i.id)?.issue.title ?? i.title}
            onChoose={({ id, workflow }, found) => {
              if (workflow !== 'guided') return navigate({ name: 'issue', id });
              setAnswersByIssue((prev) => ({ ...prev, [id]: found }));
              setFromLetter((prev) => ({ ...prev, [id]: Object.keys(found) }));
              navigate({ name: 'plan', id });
            }}
          />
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
        onStart={() => navigate({ name: 'intake', id: issue.id })}
      />
    );
  } else if (route.name === 'intake') {
    page = (
      <IntakePage
        issue={view.issue}
        contentStatus={view.status}
        initialAnswers={answers ?? {}}
        initialFromLetter={fromLetter[issue.id]}
        englishQuestions={issue.questions}
        onBack={() => navigate({ name: 'issue', id: issue.id })}
        onSubmit={(next) => {
          setAnswersByIssue((prev) => ({ ...prev, [issue.id]: next }));
          navigate({ name: 'plan', id: issue.id });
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
        key={issue.id}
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
                  [issue.id]: { ...prev[issue.id], [id]: value },
                }))
              }
            />
          </>
        }
        issue={view.issue}
        plan={ready ? plan.plan : { ...plan.plan, letter: undefined }}
        letterTranslation={plan.translatedLetter}
        contentStatus={view.status}
        onBack={() => navigate({ name: 'intake', id: issue.id })}
        onRestart={() => {
          setAnswersByIssue((prev) => {
            const next = { ...prev };
            delete next[issue.id];
            return next;
          });
          setFromLetter((prev) => ({ ...prev, [issue.id]: [] }));
          navigate({ name: 'home' });
        }}
      />
    );
  } else {
    page = null;
  }

  return <Layout>{page}</Layout>;
}

/**
 * Intake and plan routes exist only for guided issues, and a plan needs
 * answers (they're lost on refresh), so send the user back a step.
 */
function redirectFor(
  route: Route,
  issue: TenantIssue | undefined,
  answers: Answers | undefined,
): Route | undefined {
  if (!issue || (route.name !== 'intake' && route.name !== 'plan')) return;
  if (issue.workflow !== 'guided') return { name: 'issue', id: issue.id };
  if (route.name === 'plan' && !answers)
    return { name: 'intake', id: issue.id };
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
