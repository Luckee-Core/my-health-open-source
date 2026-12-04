import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { FeedFormula } from '@/model';

/** Read-only copy of speech tracker rows (loaded by loadSpeechTodayThunk; My Health never writes them). */
const initialState: Record<string, FeedFormula> = {};

export const feedFormulasSlice = createSlice({
  name: 'feedFormulas',
  initialState,
  reducers: {
    setFeedFormulas: (_state, action: PayloadAction<Record<string, FeedFormula>>) => action.payload,
  },
});

export const FeedFormulasActions = feedFormulasSlice.actions;
export const feedFormulasReducer = feedFormulasSlice.reducer;
