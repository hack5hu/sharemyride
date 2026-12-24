export const BASE_URL = 'https://user-service-54en.onrender.com';

export const API_ENDPOINTS = {
  // Authentication & Session
  AUTH: {
    // Login & OTP
    LOGIN: '/auth/login',
    VERIFY_OTP: '/auth/verify-otp',
    RESEND_OTP: 'auth/resend-otp',
    TRUECALLER_LOGIN: '/auth/truecaller-login',

    // Session & Account
    REFRESH_TOKEN: '/auth/refresh',
    LOGOUT: 'auth/logout',
    ACCOUNT: '/auth/account',
  },

  // User Profile, Vehicles & Wallet
  USER: {
    // Profile
    PROFILE: '/user/profile',
    DELETE_PHOTO: '/user/profile/photo',

    // Vehicles
    VEHICLES: '/user/vehicle',

    // Wallet & Safety
    PASSBOOK: '/user/passbook',
    CANCELLATION_DUES: '/user/cancellation-dues',
    REPORT: '/user/report',
  },

  // Rides, Bookings, Tracking & Ratings
  RIDE: {
    // Publishing & Discovery
    PUBLISH: '/ride',
    UPDATE_RIDE: (id: string | number) => `/ride/${id}`,
    RIDE_DRIVER: (id: string | number) => `/ride/${id}/driver`,
    PUBLISHED: '/ride/published',
    SEARCH: '/ride/search',
    PREFERENCES: '/ride/preferences',

    // Ride Lists & Details
    GET_MY_RIDES: '/ride/my-rides',
    GET_RIDE_DETAIL: (id: string | number) => `/ride/${id}/detail`,
    GET_MY_RIDE_DETAIL: (id: string | number) => `/ride/my-rides/${id}/detail`,

    // Bookings & Requests
    BOOK_RIDE: (id: string | number) => `/ride/${id}/book`,
    PENDING_BOOKINGS: '/ride/bookings/pending',
    DRIVER_PENDING_REQUESTS: '/ride/driver/pending-requests',
    UPDATE_BOOKING_STATUS: (bookingId: string | number) =>
      `/ride/booking/${bookingId}/status`,
    CHECK_IN: (bookingId: string | number) =>
      `/ride/booking/${bookingId}/check-in`,

    // Cancellations
    CANCEL_RIDE: (id: string | number) => `/ride/${id}/cancel`,
    CANCEL_BOOKING: (bookingId: string | number) =>
      `/ride/booking/${bookingId}/cancel`,

    // Live Location Tracking
    UPDATE_LOCATION: (id: string | number) => `/ride/${id}/location`,
    SYNC_BACKLOG: (id: string | number) => `/ride/${id}/location/backlog`,

    // Ratings & Reporting
    SUBMIT_RATING: '/rating',
    GET_USER_RATINGS: (userId: string) => `/rating/user/${userId}`,
    REPORT: '/ride/report',
  },

  // Payments & Orders
  PAYMENT: {
    CHECKOUT: (rideId: string | number) => `/payment/checkout/${rideId}`,
    CREATE_ORDER: '/payment/create-order',
    VERIFY: '/payment/verify',
    STATUS: (bookingId: string | number) => `/payment/status/${bookingId}`,
    HISTORY: '/payment/history',
  },

  // Vendor & Host Management
  VENDOR: {
    DRIVERS: '/vendor/drivers',
    DRIVER: (driverId: number | string) => `/vendor/drivers/${driverId}`,
  },

  // User Feedback
  FEEDBACK: {
    SUBMIT: '/feedback',
    MY_FEEDBACK: '/feedback/me',
  },

  // App Configuration
  CONFIG: {
    FEATURE_TOGGLES: '/app/toggles',
  },
} as const;
