import { useCallback, useEffect, useState } from 'react';
import type { Answers } from '@ratl/shared';

export const KEY = 'ratl-case';

export interface Saved {
  complaint: string;
  answers: Record<string, Answers>;
  /** Question ids answered by the tenant's letter, by issue id. */
  fromLetter: Record<string, string[]>;
}

const EMPTY: Saved = { complaint: '', answers: {}, fromLetter: {} };

type StoreName = 'localStorage' | 'sessionStorage';

const isRecord = (v: unknown) =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

function read(store: StoreName): Saved | undefined {
  try {
    const v = JSON.parse(window[store].getItem(KEY) ?? 'null') as Saved | null;
    return v &&
      typeof v.complaint === 'string' &&
      isRecord(v.answers) &&
      isRecord(v.fromLetter)
      ? v
      : undefined;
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
