import { useState } from 'react';
import { useI18n } from '../../i18n/I18nProvider.tsx';
import { readPhoto } from './readPhoto.ts';
import './reader.css';

export interface PhotoButtonProps {
  label: string;
  /** Use the letter's text. Return a message if it didn't help. */
  onText: (text: string) => string | undefined;
}

export function PhotoButton({ label, onText }: PhotoButtonProps) {
  const { t } = useI18n();
  const [percent, setPercent] = useState<number>();
  const [message, setMessage] = useState<string>();
  const reading = percent !== undefined;

  const read = async (photo: File) => {
    setMessage(undefined);
    setPercent(0);
    try {
      setMessage(onText(await readPhoto(photo, setPercent)));
    } catch {
      setMessage(t.reader.readFailed);
    } finally {
      setPercent(undefined);
    }
  };

  return (
    <>
      <label className="button reader-button" aria-disabled={reading}>
        {reading ? t.reader.reading(percent) : label}
        <input
          id="letter-photo"
          type="file"
          accept="image/*,.heic,.heif"
          disabled={reading}
          onChange={(e) => {
            const photo = e.target.files?.[0];
            e.target.value = '';
            if (photo) void read(photo);
          }}
        />
      </label>
      <p className="reader-message" aria-live="polite" hidden={!message}>
        {message}
      </p>
    </>
  );
}

export function PhotoReader({
  title,
  onText,
}: Omit<PhotoButtonProps, 'label'> & { title: string }) {
  const { t } = useI18n();
  return (
    <section className="reader" aria-label={title}>
      <h2>{title}</h2>
      <p>{t.reader.photoText}</p>
      <PhotoButton label={t.reader.addPhoto} onText={onText} />
    </section>
  );
}
