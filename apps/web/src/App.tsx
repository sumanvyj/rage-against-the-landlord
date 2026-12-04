import { useEffect, useMemo } from 'react';
import {
  buildTimeline,
  fixtureIssues,
  generateActionPlan,
  tenantIssues,
  type Answers,
  type TenantIssue,
} from '@ratl/shared';
import { DiscoveryPage } from './features/discovery/DiscoveryPage.tsx';
import { IssueDetailPage } from './features/discovery/IssueDetailPage.tsx';
import { Layout } from './features/discovery/Layout.tsx';
import { CaseTimeline } from './features/reader/CaseTimeline.tsx';
import { ComplaintBox } from './features/reader/ComplaintBox.tsx';
import { ActionPlanPage } from './features/resolution/ActionPlanPage.tsx';
import { IntakePage } from './features/resolution/IntakePage.tsx';
import { SavedBar } from './features/saved/SavedBar.tsx';
import { SavedCases } from './features/saved/SavedCases.tsx';
import { useSaved, type Saved } from './features/saved/useSaved.ts';
import {
  hrefFor,
  navigate,
  todayLocal,
  useRoute,
  type Route,
} from './lib/routing.ts';

// Production hides issues whose sources no person has checked yet.
const READY = tenantIssues.filter(
  (i) =>
    import.meta.env.DEV || i.sources.every((s) => s.verifiedBy === 'human'),
);
// TODO(integration): drop the fixtures once the catalog has checked issues.
const ISSUES: TenantIssue[] = READY.length > 0 ? READY : fixtureIssues;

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

  const issue =
    'id' in route ? issues.find((i) => i.id === route.id) : undefined;
  const answers = issue ? answersByIssue[issue.id] : undefined;

  const redirect = redirectFor(route, issue, answers);
  const redirectHref = redirect && hrefFor(redirect);
  useEffect(() => {
    if (redirect) navigate(redirect, { replace: true });
    // Re-run only when the target changes, not on every new route object.
  }, [redirectHref]);

  const plan = useMemo(
    () =>
      route.name === 'plan' && issue && answers
        ? generateActionPlan(issue, answers, todayLocal())
        : undefined,
    [route.name, issue, answers],
  );

  let page;
  if (redirect) {
    page = null;
  } else if (route.name === 'home') {
    page = (
      <DiscoveryPage
        issues={issues}
        onSelectIssue={(id) => navigate({ name: 'issue', id })}
        start={
          <>
            <SavedCases
              issues={issues}
              answers={answersByIssue}
              today={todayLocal()}
            />
            <ComplaintBox
              issues={issues}
              text={complaint}
              setText={(change) => store.setPart('complaint', change)}
              onChoose={({ id, workflow }, found) => {
                if (workflow !== 'guided')
                  return navigate({ name: 'issue', id });
                setAnswersByIssue((prev) => ({ ...prev, [id]: found }));
                setFromLetter((prev) => ({
                  ...prev,
                  [id]: Object.keys(found),
                }));
                navigate({ name: 'plan', id });
              }}
            />
            <SavedBar store={store} />
          </>
        }
      />
    );
  } else if (!issue) {
    page = <NotFound />;
  } else if (route.name === 'issue') {
    page = (
      <IssueDetailPage
        issue={issue}
        onBack={() => navigate({ name: 'home' })}
        onStart={() => navigate({ name: 'intake', id: issue.id })}
      />
    );
  } else if (route.name === 'intake') {
    page = (
      <IntakePage
        issue={issue}
        initialAnswers={answers ?? {}}
        initialFromLetter={fromLetter[issue.id]}
        onBack={() => navigate({ name: 'issue', id: issue.id })}
        onChange={(next, letter) => {
          // Until something is answered there is no case to keep.
          if (!answers && Object.keys(next).length === 0) return;
          setAnswersByIssue((prev) => ({ ...prev, [issue.id]: next }));
          setFromLetter((prev) => ({ ...prev, [issue.id]: letter }));
        }}
        onSubmit={(next) => {
          setAnswersByIssue((prev) => ({ ...prev, [issue.id]: next }));
          navigate({ name: 'plan', id: issue.id });
        }}
      />
    );
  } else if (plan && answers) {
    const timeline = buildTimeline(issue, answers, todayLocal());
    page = (
      <ActionPlanPage
        key={issue.id}
        issue={issue}
        plan={plan}
        timeline={
          timeline && <CaseTimeline timeline={timeline} today={todayLocal()} />
        }
        onBack={() => navigate({ name: 'intake', id: issue.id })}
        onRestart={() => {
          setAnswersByIssue((prev) => {
            const next = { ...prev };
            delete next[issue.id];
            return next;
          });
          setFromLetter((prev) => ({ ...prev, [issue.id]: [] }));
          store.setPart('complaint', () => '');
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
      {page}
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
    return { name: 'intake', id: issue.id };
  return;
}

function NotFound() {
  return (
    <div>
      <h1 className="page-title">Not found.</h1>
      <p>We couldn't find that page or issue.</p>
      <a className="button" href="#/">
        See all issues
      </a>
    </div>
  );
}
