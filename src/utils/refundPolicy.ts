export enum RefundTier {
  FULL = 'FULL',
  HIGH = 'HIGH',
  HALF = 'HALF',
  NONE = 'NONE',
}

export interface RefundEstimate {
  refundPercentage: number;
  estimatedRefundAmount: number;
  hoursRemaining: number;
  tier: RefundTier;
}

export const REFUND_POLICY_TIERS = [
  { tier: RefundTier.FULL, minHours: 3, percentage: 100 },
  { tier: RefundTier.HIGH, minHours: 2, percentage: 80 },
  { tier: RefundTier.HALF, minHours: 1, percentage: 50 },
  { tier: RefundTier.NONE, minHours: 0, percentage: 0 },
] as const;

export const calculateRefundEstimate = (
  departureTimeIso?: string,
  paidAmount: number = 0,
): RefundEstimate => {
  const safeAmount = Math.max(0, Number(paidAmount) || 0);
  if (!departureTimeIso) {
    return {
      refundPercentage: 100,
      estimatedRefundAmount: safeAmount,
      hoursRemaining: 3,
      tier: RefundTier.FULL,
    };
  }

  const departureMs = new Date(departureTimeIso).getTime();
  const hoursRemaining = Number.isNaN(departureMs)
    ? 3
    : Math.max(0, (departureMs - Date.now()) / (1000 * 60 * 60));

  let matchedTier: (typeof REFUND_POLICY_TIERS)[number] =
    REFUND_POLICY_TIERS[REFUND_POLICY_TIERS.length - 1];

  for (const item of REFUND_POLICY_TIERS) {
    if (hoursRemaining >= item.minHours) {
      matchedTier = item;
      break;
    }
  }

  const estimatedRefundAmount = Math.round(
    (safeAmount * matchedTier.percentage) / 100,
  );

  return {
    refundPercentage: matchedTier.percentage,
    estimatedRefundAmount,
    hoursRemaining,
    tier: matchedTier.tier,
  };
};
