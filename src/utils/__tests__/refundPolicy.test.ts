import { calculateRefundEstimate, RefundTier } from '../refundPolicy';

describe('calculateRefundEstimate', () => {
  const now = Date.now();
  const inHours = (hours: number) =>
    new Date(now + hours * 60 * 60 * 1000).toISOString();

  it('charges 3% fee (₹310.40 refund on ₹320) more than 6 hours before', () => {
    const res = calculateRefundEstimate(inHours(7), 320);
    expect(res.tier).toBe(RefundTier.OVER_6_HOURS);
    expect(res.feePercentage).toBe(3);
    expect(res.refundPercentage).toBe(97);
    expect(res.estimatedRefundAmount).toBe(310.4);
  });

  it('charges 10% fee (₹288 refund on ₹320) 4 to 6 hours before', () => {
    const res = calculateRefundEstimate(inHours(5), 320);
    expect(res.tier).toBe(RefundTier.FOUR_TO_SIX_HOURS);
    expect(res.feePercentage).toBe(10);
    expect(res.estimatedRefundAmount).toBe(288);
  });

  it('charges 20% fee (₹256 refund on ₹320) 2 to 4 hours before', () => {
    const res = calculateRefundEstimate(inHours(3), 320);
    expect(res.tier).toBe(RefundTier.TWO_TO_FOUR_HOURS);
    expect(res.feePercentage).toBe(20);
    expect(res.estimatedRefundAmount).toBe(256);
  });

  it('charges 30% fee (₹224 refund on ₹320) 1 to 2 hours before', () => {
    const res = calculateRefundEstimate(inHours(1.5), 320);
    expect(res.tier).toBe(RefundTier.ONE_TO_TWO_HOURS);
    expect(res.feePercentage).toBe(30);
    expect(res.estimatedRefundAmount).toBe(224);
  });

  it('charges 40% fee (₹192 refund on ₹320) less than 1 hour before', () => {
    const res = calculateRefundEstimate(inHours(0.5), 320);
    expect(res.tier).toBe(RefundTier.UNDER_1_HOUR);
    expect(res.feePercentage).toBe(40);
    expect(res.estimatedRefundAmount).toBe(192);
  });

  it('charges 50% fee (₹160 refund on ₹320) after start time', () => {
    const res = calculateRefundEstimate(inHours(-0.5), 320);
    expect(res.tier).toBe(RefundTier.AFTER_START);
    expect(res.feePercentage).toBe(50);
    expect(res.estimatedRefundAmount).toBe(160);
  });
});
