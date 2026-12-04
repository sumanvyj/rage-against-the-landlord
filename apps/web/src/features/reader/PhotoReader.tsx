import { useState } from 'react';
import { readPhoto } from './readPhoto.ts';
import './reader.css';

export interface PhotoButtonProps {
  label: string;
  /** Use the letter's text. Return a message if it didn't help. */
  onText: (text: string) => string | undefined;
}

export function PhotoButton({ label, onText }: PhotoButtonProps) {
  const [percent, setPercent] = useState<number>();
  const [message, setMessage] = useState<string>();
  const reading = percent !== undefined;

  const read = async (photo: File) => {
    setMessage(undefined);
    setPercent(0);
    try {
      setMessage(onText(await readPhoto(photo, setPercent)));
    } catch {
      setMessage("We couldn't read that photo. Try again with more light.");
    } finally {
      setPercent(undefined);
    }
  };

  return (
    <>
      <label className="button reader-button" aria-disabled={reading}>
        {reading ? `Reading… ${percent}%` : label}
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
  return (
    <section className="reader" aria-label={title}>
      <h2>{title}</h2>
      <p>
        Take a photo and we'll fill in what it says. It's read on this device
        and never uploaded.
      </p>
      <PhotoButton label="Add a photo" onText={onText} />
    </section>
  );
}
