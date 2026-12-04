'use client';

import { useMemo } from 'react';
import { SPEECH_WEB_SPEECH_THERAPY_URL } from '@/config/speech-web';
import { buildTodayTherapyRows } from '@/packages/speech-therapy/build-today-therapy-rows';
import { compareTodayTherapyRows } from '@/packages/speech-therapy/compare-today-therapy-rows';
import { useAppSelector } from '@/store';
import { getLocalDateKey } from '@/utils/date';
import { SpeechUnavailable } from '../speech-unavailable';
import { SpeechTherapyTodayTable } from './today';

/**
 * Read-only card: today's speech exercises from the speech tracker.
 */
export const SpeechTherapyOverview = () => {
  const status = useAppSelector((state) => state.speechStatus);
  const exercisesDump = useAppSelector((state) => state.therapyExercises);
  const logsDump = useAppSelector((state) => state.therapyExerciseLogs);
  const todayKey = useMemo(() => getLocalDateKey(), []);

  const rows = useMemo(() => {
    const built = buildTodayTherapyRows(exercisesDump, logsDump, todayKey);
    return [...built].sort(compareTodayTherapyRows);
  }, [exercisesDump, logsDump, todayKey]);

  const incompleteCount = useMemo(
    () => rows.filter((row) => !row.isComplete && !row.isSkipped).length,
    [rows],
  );

  const ready = status.loaded && !status.unavailable;

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>
          Speech therapy
          {ready && rows.length > 0 &&
            (incompleteCount === 0 ? (
              <span className={styles.completeBadge}>Done</span>
            ) : (
              <span className={styles.badge}>{incompleteCount} left</span>
            ))}
        </h2>
        <a href={SPEECH_WEB_SPEECH_THERAPY_URL} target="_blank" rel="noreferrer" className={styles.link}>
          Open tracker
        </a>
      </div>
      {!ready ? (
        <SpeechUnavailable />
      ) : rows.length === 0 ? (
        <p className={styles.body}>No daily or session-today exercises yet.</p>
      ) : (
        <SpeechTherapyTodayTable rows={rows} />
      )}
    </section>
  );
};

const styles = {
  section: `
    rounded-lg border border-gray-200 bg-white p-3
    space-y-2
  `,
  sectionHeader: `flex items-center justify-between gap-3`,
  sectionTitle: `text-sm font-semibold text-gray-900 flex items-center gap-2`,
  badge: `rounded-full bg-gray-800 px-2 py-0.5 text-xs font-medium text-white`,
  completeBadge: `rounded-full bg-green-700 px-2 py-0.5 text-xs font-medium text-white`,
  link: `text-xs text-gray-700 underline-offset-2 hover:underline`,
  body: `text-xs text-gray-600`,
} as const;
