import { RefundTier, calculateRefundEstimate } from '../refundPolicy';

describe('calculateRefundEstimate', () => {
  it('returns 100% refund when 3+ hours remain before departure', () => {
    const fourHoursLater = new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString();
    const res = calculateRefundEstimate(fourHoursLater, 500);
    expect(res.refundPercentage).toBe(100);
    expect(res.estimatedRefundAmount).toBe(500);
    expect(res.tier).toBe(RefundTier.FULL);
  });

  it('returns 80% refund when 2 to 3 hours remain', () => {
    const twoPointFiveHoursLater = new Date(
      Date.now() + 2.5 * 60 * 60 * 1000,
    ).toISOString();
    const res = calculateRefundEstimate(twoPointFiveHoursLater, 500);
    expect(res.refundPercentage).toBe(80);
    expect(res.estimatedRefundAmount).toBe(400);
    expect(res.tier).toBe(RefundTier.HIGH);
  });

  it('returns 50% refund when 1 to 2 hours remain', () => {
    const onePointFiveHoursLater = new Date(
      Date.now() + 1.5 * 60 * 60 * 1000,
    ).toISOString();
    const res = calculateRefundEstimate(onePointFiveHoursLater, 500);
    expect(res.refundPercentage).toBe(50);
    expect(res.estimatedRefundAmount).toBe(250);
    expect(res.tier).toBe(RefundTier.HALF);
  });

  it('returns 0% refund when under 1 hour remains', () => {
    const thirtyMinsLater = new Date(Date.now() + 30 * 60 * 1000).toISOString();
    const res = calculateRefundEstimate(thirtyMinsLater, 500);
    expect(res.refundPercentage).toBe(0);
    expect(res.estimatedRefundAmount).toBe(0);
    expect(res.tier).toBe(RefundTier.NONE);
  });
});
