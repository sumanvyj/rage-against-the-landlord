import { useI18n } from '../../i18n/I18nProvider.tsx';
import { navigate } from '../../lib/routing.ts';
import type { useSaved } from './useSaved.ts';
import './saved.css';

/** Says where the tenant's answers are kept, and lets them save or delete. */
export function SavedBar({ store }: { store: ReturnType<typeof useSaved> }) {
  const t = useI18n().t.saved;
  const { deleted, isEmpty, onDevice, works } = store;

  if (isEmpty)
    return (
      <p className="saved-message" role="status">
        {deleted !== undefined && (deleted ? t.deleted : t.deleteFailed)}
      </p>
    );

  return (
    <section className="saved-bar" aria-label={t.label}>
      <p role="status">{!works ? t.blocked : onDevice ? t.device : t.tab}</p>
      <div className="actions">
        {!onDevice && works && (
          <button type="button" className="button" onClick={store.keepOnDevice}>
            {t.keep}
          </button>
        )}
        <button
          type="button"
          className="button"
          onClick={() => {
            if (!window.confirm(t.confirm)) return;
            store.deleteAll();
            navigate({ name: 'home' }, { replace: true });
          }}
        >
          {t.delete}
        </button>
      </div>
    </section>
  );
}
