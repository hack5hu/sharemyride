/**
 * Centralized Feature Toggle names, default values, and normalization helpers.
 * Use these enum keys everywhere instead of raw strings.
 */
export enum FeatureToggle {
  CITY_TO_CITY = 'CITY_TO_CITY',
  PAYMENT_GATEWAY = 'PAYMENT_GATEWAY',
  SEAT_SELECTION = 'SEAT_SELECTION',
  FRONT_SEAT_PREMIUM = 'FRONT_SEAT_PREMIUM',
  PAYMENT_HISTORY = 'PAYMENT_HISTORY',
  INVOICE_DOWNLOAD = 'INVOICE_DOWNLOAD',
  PAYMENT_DISPUTE = 'PAYMENT_DISPUTE',
  SHARE_RIDE_DETAILS = 'SHARE_RIDE_DETAILS',
  LOCAL_RIDES = 'LOCAL_RIDES',
  TRUECALLER_LOGIN = 'TRUECALLER_LOGIN',
  CANCEL_REFUND_POLICY = 'CANCEL_REFUND_POLICY',
  RIDE_CHECK_IN = 'RIDE_CHECK_IN',
}

export type FeatureToggleMap = Partial<Record<FeatureToggle, boolean>>;
export type FeatureToggleOverrides = Partial<Record<FeatureToggle, boolean>>;

/** Maps backend toggle keys (from GET /app/toggles) to app FeatureToggle enum keys. */
export const REMOTE_TOGGLE_KEY_MAP: Readonly<Record<string, FeatureToggle>> = {
  cityToCityEnabled: FeatureToggle.CITY_TO_CITY,
  intraCityEnabled: FeatureToggle.LOCAL_RIDES,
  paymentEnabled: FeatureToggle.PAYMENT_GATEWAY,
  rideCheckInEnabled: FeatureToggle.RIDE_CHECK_IN,
  seatSelectionEnabled: FeatureToggle.SEAT_SELECTION,
};

export const ALL_FEATURE_TOGGLES: readonly FeatureToggle[] = Object.values(
  FeatureToggle,
);

export const FEATURE_TOGGLE_CACHE_TTL_MS = 5 * 60 * 1000;

export interface FeatureToggleArrayItem {
  key?: string;
  name?: string;
  enabled?: boolean;
  value?: boolean;
}

export type RawFeatureTogglePayload =
  | Partial<Record<string, boolean>>
  | FeatureToggleArrayItem[]
  | {
      features?: Partial<Record<string, boolean>> | FeatureToggleArrayItem[];
      toggles?: Partial<Record<string, boolean>> | FeatureToggleArrayItem[];
      items?: FeatureToggleArrayItem[];
      cancellationFees?: {
        driver?: number;
        [key: string]: unknown;
      };
    };

const VALID_KEYS = new Set<string>(ALL_FEATURE_TOGGLES);

const resolveEnumKey = (rawKey: string): FeatureToggle | undefined => {
  if (REMOTE_TOGGLE_KEY_MAP[rawKey]) {
    return REMOTE_TOGGLE_KEY_MAP[rawKey];
  }
  if (VALID_KEYS.has(rawKey)) {
    return rawKey as FeatureToggle;
  }

  return undefined;
};

const parseToggleSource = (
  source: Partial<Record<string, boolean>> | FeatureToggleArrayItem[],
  result: FeatureToggleMap,
): void => {
  if (Array.isArray(source)) {
    source.forEach(item => {
      const rawKey = item.key ?? item.name;
      const val = item.enabled ?? item.value;
      const enumKey = rawKey ? resolveEnumKey(rawKey) : undefined;
      if (enumKey && typeof val === 'boolean') {
        result[enumKey] = val;
      }
    });

    return;
  }

  Object.entries(source).forEach(([rawKey, val]) => {
    const enumKey = resolveEnumKey(rawKey);
    if (enumKey && typeof val === 'boolean') {
      result[enumKey] = val;
    }
  });
};

/**
 * Normalizes backend toggle responses into a strict FeatureToggleMap.
 * Supports:
 * - Flat object: `{ PAYMENT_GATEWAY: true }`
 * - Wrapped object: `{ features: { ... } }` or `{ toggles: { ... } }`
 * - Array: `[{ key: 'PAYMENT_GATEWAY', enabled: true }]`
 */
export const normalizeFeatureToggles = (
  raw: RawFeatureTogglePayload | null | undefined,
): FeatureToggleMap => {
  const result: FeatureToggleMap = {};
  if (!raw || typeof raw !== 'object') return result;

  if (Array.isArray(raw)) {
    parseToggleSource(raw, result);

    return result;
  }

  if ('features' in raw && raw.features && typeof raw.features === 'object') {
    parseToggleSource(raw.features, result);

    return result;
  }

  if ('toggles' in raw && raw.toggles && typeof raw.toggles === 'object') {
    parseToggleSource(raw.toggles, result);

    return result;
  }

  if ('items' in raw && Array.isArray(raw.items)) {
    parseToggleSource(raw.items, result);

    return result;
  }

  parseToggleSource(raw as Partial<Record<string, boolean>>, result);

  return result;
};
