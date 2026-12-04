import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { FeedLog } from '@/model';

/** Read-only copy of speech tracker rows (loaded by loadSpeechTodayThunk; My Health never writes them). */
const initialState: Record<string, FeedLog> = {};

export const feedLogsSlice = createSlice({
  name: 'feedLogs',
  initialState,
  reducers: {
    setFeedLogs: (_state, action: PayloadAction<Record<string, FeedLog>>) => action.payload,
  },
});

export const FeedLogsActions = feedLogsSlice.actions;
export const feedLogsReducer = feedLogsSlice.reducer;
