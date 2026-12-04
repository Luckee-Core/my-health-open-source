import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { TherapyExerciseLog } from '@/model';

/** Read-only copy of speech tracker rows (loaded by loadSpeechTodayThunk; My Health never writes them). */
const initialState: Record<string, TherapyExerciseLog> = {};

export const therapyExerciseLogsSlice = createSlice({
  name: 'therapyExerciseLogs',
  initialState,
  reducers: {
    setTherapyExerciseLogs: (_state, action: PayloadAction<Record<string, TherapyExerciseLog>>) => action.payload,
  },
});

export const TherapyExerciseLogsActions = therapyExerciseLogsSlice.actions;
export const therapyExerciseLogsReducer = therapyExerciseLogsSlice.reducer;
