'use client';

import type { TodayTherapyRow } from '@/packages/speech-therapy/build-today-therapy-rows';
import { SpeechTherapyTodayRow } from './row';

type Props = {
  rows: TodayTherapyRow[];
};

/**
 * Read-only table of today's speech exercises (logging happens in the speech tracker).
 */
export const SpeechTherapyTodayTable = ({ rows }: Props) => (
  <table className={styles.table}>
    <thead className={styles.thead}>
      <tr>
        <th className={styles.th}>Exercise</th>
        <th className={styles.th}>Progress</th>
      </tr>
    </thead>
    <tbody>
      {rows.map((row) => (
        <SpeechTherapyTodayRow key={row.exercise.id} row={row} />
      ))}
    </tbody>
  </table>
);

const styles = {
  table: `w-full divide-y divide-gray-200 text-xs`,
  thead: `bg-gray-50`,
  th: `px-2 py-0.5 text-left font-medium text-gray-700`,
} as const;
