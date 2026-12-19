import { FeatureToggle, normalizeFeatureToggles } from '../featureToggles';

describe('featureToggles', () => {
  it('returns empty map when payload is null or empty', () => {
    expect(normalizeFeatureToggles(null)).toEqual({});
    expect(normalizeFeatureToggles(undefined)).toEqual({});
    expect(normalizeFeatureToggles({})).toEqual({});
  });

  it('normalizes a flat toggle map and ignores unknown keys', () => {
    const result = normalizeFeatureToggles({
      [FeatureToggle.SEAT_SELECTION]: true,
      [FeatureToggle.PAYMENT_GATEWAY]: false,
      UNKNOWN_KEY: true,
    });

    expect(result[FeatureToggle.SEAT_SELECTION]).toBe(true);
    expect(result[FeatureToggle.PAYMENT_GATEWAY]).toBe(false);
    expect(result[FeatureToggle.PAYMENT_HISTORY]).toBeUndefined();
    expect('UNKNOWN_KEY' in result).toBe(false);
  });

  it('normalizes wrapped { features } and { toggles } responses', () => {
    const fromFeatures = normalizeFeatureToggles({
      features: { [FeatureToggle.FRONT_SEAT_PREMIUM]: true },
    });
    const fromToggles = normalizeFeatureToggles({
      toggles: { [FeatureToggle.SHARE_RIDE_DETAILS]: true },
    });

    expect(fromFeatures[FeatureToggle.FRONT_SEAT_PREMIUM]).toBe(true);
    expect(fromToggles[FeatureToggle.SHARE_RIDE_DETAILS]).toBe(true);
  });

  it('normalizes array responses [{ key, enabled }]', () => {
    const result = normalizeFeatureToggles([
      { key: FeatureToggle.LOCAL_RIDES, enabled: false },
      { name: FeatureToggle.INVOICE_DOWNLOAD, value: false },
    ]);

    expect(result[FeatureToggle.LOCAL_RIDES]).toBe(false);
    expect(result[FeatureToggle.INVOICE_DOWNLOAD]).toBe(false);
  });

  it('normalizes /app/toggles response with camelCase backend keys', () => {
    const result = normalizeFeatureToggles({
      toggles: {
        cityToCityEnabled: false,
        intraCityEnabled: true,
        paymentEnabled: false,
      },
      items: [
        { key: 'cityToCityEnabled', enabled: false },
        { key: 'intraCityEnabled', enabled: true },
        { key: 'paymentEnabled', enabled: false },
      ],
    });

    expect(result[FeatureToggle.CITY_TO_CITY]).toBe(false);
    expect(result[FeatureToggle.LOCAL_RIDES]).toBe(true);
    expect(result[FeatureToggle.PAYMENT_GATEWAY]).toBe(false);
  });
});
