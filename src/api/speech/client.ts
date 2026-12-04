import { getApiClient } from '@/api/client';
import { fromCaughtError, fromExpressBody } from '@/api/_shared/express-response';
import type { ApiResponse } from '@/api/types';
import type { SpeechTodayResult } from '@/model';

type Body = { success: boolean; data?: SpeechTodayResult; error?: string };

/**
 * Loads today's read-only speech rows from Express (which reads the speech tracker).
 */
export const getSpeechToday = async (date: string): Promise<ApiResponse<SpeechTodayResult>> => {
  try {
    const { data } = await getApiClient().get<Body>(`/api/data/speech/today?date=${encodeURIComponent(date)}`);
    return fromExpressBody(data, 'Failed to load speech data');
  } catch (error: unknown) {
    return fromCaughtError(error, 'Failed to load speech data');
  }
};
