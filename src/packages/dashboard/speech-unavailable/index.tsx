'use client';

import { useAppSelector } from '@/store';

/**
 * Body text for a speech card while speech data is loading or unreachable; null once loaded.
 */
export const SpeechUnavailable = () => {
  const status = useAppSelector((state) => state.speechStatus);
  if (!status.loaded) return <p className={styles.body}>Loading speech data…</p>;
  if (status.unavailable) {
    return (
      <p className={styles.body} title={status.reason ?? undefined}>
        Speech data unavailable. The speech tracker could not be reached.
      </p>
    );
  }
  return null;
};

const styles = {
  body: `text-xs text-gray-500`,
} as const;
