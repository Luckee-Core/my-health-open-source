import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { TherapyExercise } from '@/model';

/** Read-only copy of speech tracker rows (loaded by loadSpeechTodayThunk; My Health never writes them). */
const initialState: Record<string, TherapyExercise> = {};

export const therapyExercisesSlice = createSlice({
  name: 'therapyExercises',
  initialState,
  reducers: {
    setTherapyExercises: (_state, action: PayloadAction<Record<string, TherapyExercise>>) => action.payload,
  },
});

export const TherapyExercisesActions = therapyExercisesSlice.actions;
export const therapyExercisesReducer = therapyExercisesSlice.reducer;
