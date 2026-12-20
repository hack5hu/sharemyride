export enum RefundTier {
  OVER_6_HOURS = 'OVER_6_HOURS',
  FOUR_TO_SIX_HOURS = 'FOUR_TO_SIX_HOURS',
  TWO_TO_FOUR_HOURS = 'TWO_TO_FOUR_HOURS',
  ONE_TO_TWO_HOURS = 'ONE_TO_TWO_HOURS',
  UNDER_1_HOUR = 'UNDER_1_HOUR',
  AFTER_START = 'AFTER_START',
}

export interface RefundEstimate {
  feePercentage: number;
  feeAmount: number;
  refundPercentage: number;
  estimatedRefundAmount: number;
  hoursRemaining: number;
  tier: RefundTier;
}

export const REFUND_POLICY_TIERS = [
  {
    tier: RefundTier.OVER_6_HOURS,
    minHours: 6,
    feePercentage: 3,
    percentage: 97,
  },
  {
    tier: RefundTier.FOUR_TO_SIX_HOURS,
    minHours: 4,
    feePercentage: 10,
    percentage: 90,
  },
  {
    tier: RefundTier.TWO_TO_FOUR_HOURS,
    minHours: 2,
    feePercentage: 20,
    percentage: 80,
  },
  {
    tier: RefundTier.ONE_TO_TWO_HOURS,
    minHours: 1,
    feePercentage: 30,
    percentage: 70,
  },
  {
    tier: RefundTier.UNDER_1_HOUR,
    minHours: 0,
    feePercentage: 40,
    percentage: 60,
  },
  {
    tier: RefundTier.AFTER_START,
    minHours: -Infinity,
    feePercentage: 50,
    percentage: 50,
  },
] as const;

export const calculateRefundEstimate = (
  departureTimeIso?: string,
  paidAmount: number = 0,
): RefundEstimate => {
  const safeAmount = Math.max(0, Number(paidAmount) || 0);
  if (!departureTimeIso) {
    const feeAmount = Math.round(safeAmount * 3) / 100;

    return {
      feePercentage: 3,
      feeAmount,
      refundPercentage: 97,
      estimatedRefundAmount: Math.max(0, Number((safeAmount - feeAmount).toFixed(2))),
      hoursRemaining: 6,
      tier: RefundTier.OVER_6_HOURS,
    };
  }

  const departureMs = new Date(departureTimeIso).getTime();
  const hoursRemaining = Number.isNaN(departureMs)
    ? 6
    : (departureMs - Date.now()) / (1000 * 60 * 60);

  let matchedTier: (typeof REFUND_POLICY_TIERS)[number] =
    REFUND_POLICY_TIERS[REFUND_POLICY_TIERS.length - 1];

  for (const item of REFUND_POLICY_TIERS) {
    if (hoursRemaining > item.minHours) {
      matchedTier = item;
      break;
    }
  }

  const feeAmount = Number(
    ((safeAmount * matchedTier.feePercentage) / 100).toFixed(2),
  );
  const estimatedRefundAmount = Math.max(
    0,
    Number((safeAmount - feeAmount).toFixed(2)),
  );

  return {
    feePercentage: matchedTier.feePercentage,
    feeAmount,
    refundPercentage: matchedTier.percentage,
    estimatedRefundAmount,
    hoursRemaining,
    tier: matchedTier.tier,
  };
};
