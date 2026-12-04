import { getSpeechToday } from '@/api/speech';
import {
  FeedFormulasActions,
  FeedLogsActions,
  SpeechStatusActions,
  TherapyExerciseLogsActions,
  TherapyExercisesActions,
} from '@/store/dumps';
import type { AppThunk } from '@/store/types';
import { getLocalDateKey } from '@/utils/date';

const byId = <T extends { id: string }>(rows: T[]): Record<string, T> =>
  Object.fromEntries(rows.map((row) => [row.id, row]));

/**
 * Loads today's speech exercises, logs and tube-feed rows (read-only) into their dumps.
 * Separate from bootstrap so an unreachable speech tracker never fails the rest of the app.
 */
export const loadSpeechTodayThunk =
  (): AppThunk<Promise<200 | 400 | 500>> =>
  async (dispatch) => {
    const response = await getSpeechToday(getLocalDateKey());
    if (!response.ok) {
      dispatch(SpeechStatusActions.setSpeechStatus({ loaded: true, unavailable: true, reason: response.error.message }));
      return 500;
    }

    const { data, unavailable, reason } = response.data;
    if (unavailable || !data) {
      dispatch(SpeechStatusActions.setSpeechStatus({ loaded: true, unavailable: true, reason }));
      return 200;
    }

    dispatch(TherapyExercisesActions.setTherapyExercises(byId(data.exercises)));
    dispatch(TherapyExerciseLogsActions.setTherapyExerciseLogs(byId(data.logs)));
    dispatch(FeedLogsActions.setFeedLogs(byId(data.feedLogs)));
    dispatch(FeedFormulasActions.setFeedFormulas(byId(data.feedFormulas)));
    dispatch(SpeechStatusActions.setSpeechStatus({ loaded: true, unavailable: false, reason: null }));
    return 200;
  };
