export const BASE_URL = 'https://user-service-1-s6u0.onrender.com';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    VERIFY_OTP: '/auth/verify-otp',
    REFRESH_TOKEN: '/auth/refresh',
    RESEND_OTP: 'auth/resend-otp',
    LOGOUT: 'auth/logout',
    TRUECALLER_LOGIN: '/auth/truecaller-login',
    ACCOUNT: '/auth/account',
  },
  USER: {
    PROFILE: '/user/profile',
    DELETE_PHOTO: '/user/profile/photo',
    VEHICLES: '/user/vehicle',
    REPORT: '/user/report',
    PASSBOOK: '/user/passbook',
  },
  RIDE: {
    PUBLISH: '/ride',
    GET_MY_RIDES: '/ride/my-rides',
    SEARCH: '/ride/search',
    CANCEL_RIDE: (id: string | number) => `/ride/${id}/cancel`,
    CANCEL_BOOKING: (bookingId: string | number) =>
      `/ride/booking/${bookingId}/cancel`,
    BOOK_RIDE: (id: string | number) => `/ride/${id}/book`,
    GET_RIDE_DETAIL: (id: string | number) => `/ride/${id}/detail`,
    GET_MY_RIDE_DETAIL: (id: string | number) => `/ride/my-rides/${id}/detail`,
    UPDATE_BOOKING_STATUS: (bookingId: string | number) =>
      `/ride/booking/${bookingId}/status`,
    PREFERENCES: '/ride/preferences',
    PUBLISHED: '/ride/published',
    PENDING_BOOKINGS: '/ride/bookings/pending',
    DRIVER_PENDING_REQUESTS: '/ride/driver/pending-requests',
    UPDATE_LOCATION: (id: string | number) => `/ride/${id}/location`,
    SYNC_BACKLOG: (id: string | number) => `/ride/${id}/location/backlog`,
    CHECK_IN: (bookingId: string | number) =>
      `/ride/booking/${bookingId}/check-in`,
    SUBMIT_RATING: '/rating',
    GET_USER_RATINGS: (userId: string) => `/rating/user/${userId}`,
    REPORT: '/ride/report',
  },
  FEEDBACK: {
    SUBMIT: '/feedback',
    MY_FEEDBACK: '/feedback/me',
  },
  PAYMENT: {
    CHECKOUT: (rideId: string | number) => `/payment/checkout/${rideId}`,
    STATUS: (bookingId: string | number) => `/payment/status/${bookingId}`,
    HISTORY: '/payment/history',
    CREATE_ORDER: '/payment/create-order',
  },
  CONFIG: {
    FEATURE_TOGGLES: '/app/toggles',
  },
  VENDOR: {
    DRIVERS: '/vendor/drivers',
    DRIVER: (driverId: number | string) => `/vendor/drivers/${driverId}`,
  },
} as const;
