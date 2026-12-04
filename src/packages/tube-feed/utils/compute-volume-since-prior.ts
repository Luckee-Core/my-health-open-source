import type { FeedLog } from '@/model';

/** Kangaroo / similar pumps roll the cumulative total back to 0 at this cap. */
export const PUMP_TOTAL_CAP_ML = 10000;

export type VolumeSincePrior = {
  volumeMl: number;
  isCounterWrap: boolean;
};

/**
 * Derives milliliters fed since the previous snapshot.
 * A lower total without `pump_reset` is a wrap at {@link PUMP_TOTAL_CAP_ML}:
 * `(cap - previous) + current`.
 */
export const computeVolumeSincePrior = (
  current: FeedLog,
  previous: FeedLog | null,
): VolumeSincePrior => {
  const currentTotal = Number(current.total_fed_ml);

  if (!previous) {
    return { volumeMl: currentTotal, isCounterWrap: false };
  }

  const previousTotal = Number(previous.total_fed_ml);

  if (current.pump_reset) {
    return { volumeMl: currentTotal, isCounterWrap: false };
  }

  if (currentTotal < previousTotal) {
    return {
      volumeMl: PUMP_TOTAL_CAP_ML - previousTotal + currentTotal,
      isCounterWrap: true,
    };
  }

  return {
    volumeMl: currentTotal - previousTotal,
    isCounterWrap: false,
  };
};
