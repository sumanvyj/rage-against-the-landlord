import { useState } from 'react';
import type { Answers, Question } from '@ratl/shared';
import { findAnswers, type Found } from './findAnswers.ts';
import { readPhoto } from './readPhoto.ts';
import './reader.css';

export interface PhotoReaderProps {
  questions: Question[];
  onFound: (answers: Answers) => void;
}

type State =
  | { step: 'ready' }
  | { step: 'reading'; percent: number }
  | { step: 'done'; found: Found[]; text: string }
  | { step: 'failed' };

export function PhotoReader({ questions, onFound }: PhotoReaderProps) {
  const [state, setState] = useState<State>({ step: 'ready' });

  const read = async (photo: File) => {
    setState({ step: 'reading', percent: 0 });
    try {
      const text = await readPhoto(photo, (percent) =>
        setState({ step: 'reading', percent }),
      );
      const found = findAnswers(text, questions);
      onFound(Object.fromEntries(found.map((f) => [f.questionId, f.value])));
      setState({ step: 'done', found, text });
    } catch {
      setState({ step: 'failed' });
    }
  };

  const reading = state.step === 'reading';

  return (
    <section className="reader" aria-label="Read a letter from a photo">
      <h2>Got a letter from your landlord?</h2>
      <p>
        Take a photo and we'll fill in what it says. It's read on this device
        and never uploaded.
      </p>
      <label className="button reader-button" aria-disabled={reading}>
        {reading ? `Reading… ${state.percent}%` : 'Add a photo'}
        <input
          id="letter-photo"
          type="file"
          accept="image/*"
          disabled={reading}
          onChange={(e) => {
            const photo = e.target.files?.[0];
            e.target.value = '';
            if (photo) void read(photo);
          }}
        />
      </label>

      <div aria-live="polite">
        {state.step === 'failed' && (
          <p className="reader-message">
            We couldn't read that photo. Try again with more light, or fill in
            the answers below.
          </p>
        )}
        {state.step === 'done' && state.found.length === 0 && (
          <p className="reader-message">
            We didn't find any answers in that photo. Fill them in below.
          </p>
        )}
        {state.step === 'done' && state.found.length > 0 && (
          <div className="reader-message">
            <p>
              <strong>Found in your letter. Check each one below:</strong>
            </p>
            <ul>
              {state.found.map((f) => (
                <li key={f.questionId}>
                  {f.label}: <mark>{f.shown}</mark>
                </li>
              ))}
            </ul>
          </div>
        )}
        {state.step === 'done' && state.text.trim() && (
          <details>
            <summary>See the text we read</summary>
            <pre>{state.text.trim()}</pre>
          </details>
        )}
      </div>
    </section>
  );
}
