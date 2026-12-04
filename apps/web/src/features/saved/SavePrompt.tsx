import { useState } from 'react';
import { useI18n } from '../../i18n/I18nProvider.tsx';
import type { useSaved } from './useSaved.ts';
import './saved.css';

/** Stays in view at the bottom of the plan until the tenant answers it. */
export function SavePrompt({ store }: { store: ReturnType<typeof useSaved> }) {
  const t = useI18n().t.saved;
  const [step, setStep] = useState<'ask' | 'saved' | 'closed'>(
    store.onDevice ? 'closed' : 'ask',
  );
  if (step === 'closed' || !store.works) return null;

  return (
    <section className="save-prompt" aria-label={t.keep}>
      <p role="status">{step === 'ask' ? t.ask : t.saved}</p>
      <div className="actions">
        {step === 'ask' && (
          <button
            type="button"
            className="button button-primary"
            onClick={() => {
              store.keepOnDevice();
              setStep('saved');
            }}
          >
            {t.keep}
          </button>
        )}
        <button
          type="button"
          className="button"
          onClick={() => setStep('closed')}
        >
          {step === 'ask' ? t.notNow : 'OK'}
        </button>
      </div>
    </section>
  );
}
