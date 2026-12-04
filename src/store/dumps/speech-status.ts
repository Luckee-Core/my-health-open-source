import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type SpeechStatusState = {
  /** True once the first /api/data/speech/today call finished (either way). */
  loaded: boolean;
  /** True when the speech tracker could not be reached. */
  unavailable: boolean;
  reason: string | null;
};

const initialState: SpeechStatusState = { loaded: false, unavailable: false, reason: null };

export const speechStatusSlice = createSlice({
  name: 'speechStatus',
  initialState,
  reducers: {
    setSpeechStatus: (_state, action: PayloadAction<SpeechStatusState>) => action.payload,
  },
});

export const SpeechStatusActions = speechStatusSlice.actions;
export const speechStatusReducer = speechStatusSlice.reducer;
