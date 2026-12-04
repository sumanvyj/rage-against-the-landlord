import { useCallback, useEffect, useState } from 'react';
import type { Answers } from '@ratl/shared';

export const KEY = 'ratl-case';

export interface Saved {
  complaint: string;
  /** By case id: the issue id, or `issue-id~2` for a second case of it. */
  answers: Record<string, Answers>;
  /** Question ids answered by the tenant's letter, by case id. */
  fromLetter: Record<string, string[]>;
  /** The complaint each case was started from, by case id. */
  started: Record<string, string>;
}

export const issueIdOf = (caseId: string) => caseId.split('~')[0]!;

export function newCaseId(issueId: string, saved: Saved): string {
  let id = issueId;
  for (let n = 2; saved.answers[id]; n++) id = `${issueId}~${n}`;
  return id;
}

/** The case already started from this same complaint, if there is one. */
export const sameCase = (issueId: string, saved: Saved) =>
  Object.keys(saved.answers).find(
    (id) => issueIdOf(id) === issueId && saved.started[id] === saved.complaint,
  );

function without<T>(record: Record<string, T>, key: string) {
  const next = { ...record };
  delete next[key];
  return next;
}

/** Removes one case, and its complaint unless another case came from it. */
export function removeCase(saved: Saved, id: string): Saved {
  const started = without(saved.started, id);
  const used = saved.started[id] === saved.complaint;
  return {
    complaint:
      used && !Object.values(started).includes(saved.complaint)
        ? ''
        : saved.complaint,
    answers: without(saved.answers, id),
    fromLetter: without(saved.fromLetter, id),
    started,
  };
}

const EMPTY: Saved = {
  complaint: '',
  answers: {},
  fromLetter: {},
  started: {},
};

type StoreName = 'localStorage' | 'sessionStorage';

const isRecord = (v: unknown) =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

function read(store: StoreName): Saved | undefined {
  try {
    const v = JSON.parse(window[store].getItem(KEY) ?? 'null') as Saved | null;
    if (
      !v ||
      typeof v.complaint !== 'string' ||
      !isRecord(v.answers) ||
      !Object.values(v.answers).every(isRecord) ||
      !isRecord(v.fromLetter)
    )
      return undefined;
    // Saved before there could be several cases: all came from one complaint.
    const started = isRecord(v.started)
      ? v.started
      : Object.fromEntries(
          Object.keys(v.answers).map((id) => [id, v.complaint]),
        );
    return { ...v, started };
  } catch {
    return undefined;
  }
}

/** Returns false if the browser refuses to store or delete. */
function write(store: StoreName, saved?: Saved): boolean {
  try {
    if (saved) window[store].setItem(KEY, JSON.stringify(saved));
    else window[store].removeItem(KEY);
    return true;
  } catch {
    return false;
  }
}

function load() {
  const device = read('localStorage');
  return {
    saved: device ?? read('sessionStorage') ?? EMPTY,
    onDevice: device !== undefined,
  };
}

/**
 * A refresh always keeps the tenant's answers in this tab. They outlive the
 * tab only if the tenant asks, because the device may be shared.
 */
export function useSaved() {
  const [{ saved, onDevice }, setState] = useState(load);
  const [works, setWorks] = useState(true);
  const [deleted, setDeleted] = useState<boolean>();

  const isEmpty =
    !saved.complaint.trim() && Object.keys(saved.answers).length === 0;

  useEffect(() => {
    const value = isEmpty ? undefined : saved;
    const ok = write(onDevice ? 'localStorage' : 'sessionStorage', value);
    if (ok && onDevice) write('sessionStorage');
    setWorks(ok);
  }, [saved, onDevice, isEmpty]);

  // Deleting or changing a saved case in one tab does the same in the others.
  useEffect(() => {
    if (!onDevice) return;
    const onStorage = (e: StorageEvent) => {
      if (e.key !== KEY && e.key !== null) return;
      setState(load);
      if (!e.newValue) window.location.hash = '#/';
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [onDevice]);

  /** A setter for one part of the saved data, used like React's own. */
  const setPart = useCallback(
    <K extends keyof Saved>(key: K, change: (prev: Saved[K]) => Saved[K]) =>
      setState((s) => ({
        ...s,
        saved: { ...s.saved, [key]: change(s.saved[key]) },
      })),
    [],
  );

  return {
    saved,
    isEmpty,
    onDevice,
    works,
    setPart,
    removeCase: (id: string) =>
      setState((s) => ({ ...s, saved: removeCase(s.saved, id) })),
    /** Empties the complaint box, unless it holds words no case uses yet. */
    nextComplaint: () =>
      setState((s) =>
        Object.values(s.saved.started).includes(s.saved.complaint)
          ? { ...s, saved: { ...s.saved, complaint: '' } }
          : s,
      ),
    keepOnDevice: () => setState((s) => ({ ...s, onDevice: true })),
    /** After deleting: false if the browser refused. */
    deleted,
    deleteAll: () => {
      const ok = [write('localStorage'), write('sessionStorage')];
      setState({ saved: EMPTY, onDevice: false });
      setDeleted(ok.every(Boolean));
    },
  };
}
