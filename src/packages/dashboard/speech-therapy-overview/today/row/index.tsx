'use client';

import type { TodayTherapyRow } from '@/packages/speech-therapy/build-today-therapy-rows';
import { formatTherapyExerciseProgress } from '@/packages/speech-therapy/format-therapy-exercise-progress';

type Props = {
  row: TodayTherapyRow;
};

export const SpeechTherapyTodayRow = ({ row }: Props) => (
  <tr className={row.isSkipped ? styles.rowSkipped : row.isComplete ? styles.rowComplete : styles.row}>
    <td className={styles.tdName}>{row.exercise.name}</td>
    <td className={styles.tdProgress}>
      {row.isSkipped
        ? 'Skipped today'
        : row.isSessionDue
          ? `Session · ${formatTherapyExerciseProgress(row.exercise, row.completedCount)}`
          : formatTherapyExerciseProgress(row.exercise, row.completedCount)}
    </td>
  </tr>
);

const styles = {
  row: ``,
  rowComplete: `bg-green-50`,
  rowSkipped: `bg-gray-50 text-gray-500`,
  tdName: `px-2 py-0.5 font-medium text-gray-900`,
  tdProgress: `px-2 py-0.5 text-gray-600`,
} as const;
