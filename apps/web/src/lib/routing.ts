import { useEffect, useState } from 'react';

export type Route =
  | { name: 'home' }
  | { name: 'issue'; id: string }
  | { name: 'intake'; id: string }
  | { name: 'plan'; id: string }
  | { name: 'not-found' };

/** Parses `#/`, `#/issues/:id`, `#/issues/:id/intake`, `#/issues/:id/plan`. */
export function parseHash(hash: string): Route {
  const path = hash.replace(/^#/, '').replace(/\/+$/, '') || '/';
  if (path === '/') return { name: 'home' };

  const match = /^\/issues\/([^/]+)(?:\/(intake|plan))?$/.exec(path);
  if (!match) return { name: 'not-found' };

  const id = decodeURIComponent(match[1]!);
  const sub = match[2];
  if (sub === 'intake') return { name: 'intake', id };
  if (sub === 'plan') return { name: 'plan', id };
  return { name: 'issue', id };
}

export function hrefFor(route: Route): string {
  switch (route.name) {
    case 'home':
    case 'not-found':
      return '#/';
    case 'issue':
      return `#/issues/${encodeURIComponent(route.id)}`;
    case 'intake':
      return `#/issues/${encodeURIComponent(route.id)}/intake`;
    case 'plan':
      return `#/issues/${encodeURIComponent(route.id)}/plan`;
  }
}

export function navigate(route: Route, options: { replace?: boolean } = {}) {
  const href = hrefFor(route);
  if (options.replace) {
    window.history.replaceState(null, '', href);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    window.location.hash = href;
  }
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

/** Today's local calendar date as YYYY-MM-DD. */
export function todayLocal(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
