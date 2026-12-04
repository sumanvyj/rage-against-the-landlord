import { navigate } from '../../lib/routing.ts';
import type { useSaved } from './useSaved.ts';
import './saved.css';

/** Says where the tenant's answers are kept, and lets them keep or delete. */
export function SavedBar({ store }: { store: ReturnType<typeof useSaved> }) {
  const { deleted, isEmpty, onDevice, works } = store;

  if (isEmpty)
    return (
      <p className="saved-message" role="status">
        {deleted === true && 'Deleted. This site has none of your answers.'}
        {deleted === false &&
          "Your browser blocked deleting. Clear this site's data in your browser settings."}
      </p>
    );

  return (
    <section className="saved-bar" aria-label="Your saved answers">
      <p role="status">
        {!works ? (
          "Your browser won't save your answers. A refresh will clear them."
        ) : onDevice ? (
          <>
            <strong>Your answers are saved on this device.</strong> Anyone who
            uses it can open them. Safari may delete them after a week without a
            visit.
          </>
        ) : (
          <>
            <strong>Your answers are kept in this tab,</strong> even if you
            refresh. Save them to come back later, but not on a shared device.
          </>
        )}
      </p>
      <div className="actions">
        {!onDevice && works && (
          <button
            type="button"
            className="button"
            onClick={() => store.keepOnDevice()}
          >
            Save on this device
          </button>
        )}
        <button
          type="button"
          className="button"
          onClick={() => {
            if (
              !window.confirm("Delete all your answers? You can't undo this.")
            )
              return;
            store.deleteAll();
            navigate({ name: 'home' }, { replace: true });
          }}
        >
          Delete my answers
        </button>
      </div>
    </section>
  );
}
