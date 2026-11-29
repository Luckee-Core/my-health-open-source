'use client';

import { useMemo } from 'react';

export type AiCostDisplayRow = {
  id: string;
  logicalKey: string;
  createdAt: string;
  inputTokens: number;
  outputTokens: number;
  modelUsed: string;
  costCents: number;
  label: string;
};

/**
 * Builds AI cost table rows from completed exchanges.
 * Speech therapy photo-import exchanges now live in the speech-therapy tracker.
 */
export const useAiCostsTableRows = (_days: number): AiCostDisplayRow[] => {
  return useMemo(() => [], []);
};
