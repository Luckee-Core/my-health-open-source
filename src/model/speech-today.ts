import type { FeedFormula } from './feed-formula';
import type { FeedLog } from './feed-log';
import type { TherapyExercise } from './therapy-exercise';
import type { TherapyExerciseLog } from './therapy-exercise-log';

/** GET /api/data/speech/today payload: raw speech rows for one day (read-only). */
export type SpeechTodayData = {
  date: string;
  exercises: TherapyExercise[];
  logs: TherapyExerciseLog[];
  feedLogs: FeedLog[];
  feedFormulas: FeedFormula[];
};

export type SpeechTodayResult = {
  data: SpeechTodayData | null;
  unavailable: boolean;
  reason: string | null;
};
