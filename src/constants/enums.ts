/**
 * Project-wide TypeScript Enums
 * Central source of truth for all statuses, types, and modes.
 */

export enum MessageStatus {
  PENDING = 'PENDING',
  SENT = 'SENT',
  DELIVERED = 'DELIVERED',
  READ = 'READ',
  FAILED = 'FAILED',
}

export enum MessageType {
  TEXT = 'text',
  LOCATION = 'location',
  IMAGE = 'image',
}

export enum ConnectionStatus {
  CONNECTING = 'CONNECTING',
  CONNECTED = 'CONNECTED',
  DISCONNECTED = 'DISCONNECTED',
}

export enum NotificationType {
  SUCCESS = 'success',
  ERROR = 'error',
  WARNING = 'warning',
  INFO = 'info',
}

export enum RideStatus {
  SCHEDULED = 'SCHEDULED',
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum TicketStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  UNDER_REVIEW = 'UNDER_REVIEW',
  RESOLVED = 'RESOLVED',
}

export enum TicketCategory {
  NEW_FEATURE_SUGGESTION = 'NEW_FEATURE_SUGGESTION',
  REPORT_ISSUE_BUG = 'REPORT_ISSUE_BUG',
  PAYMENT_ISSUE = 'PAYMENT_ISSUE',
  IMPROVEMENT_IDEA = 'IMPROVEMENT_IDEA',
  OTHER_SUGGESTIONS = 'OTHER_SUGGESTIONS',
}

export enum RideType {
  LOCAL = 'local',
  INTERCITY = 'intercity',
}

export enum RouteLineType {
  DRIVER_ROUTE = 'driver_route',
  PICKUP_CONNECTOR = 'pickup_connector',
  DROPOFF_CONNECTOR = 'dropoff_connector',
}

export enum MapMarkerType {
  USER_PICKUP = 'user_pickup',
  USER_DROPOFF = 'user_dropoff',
  DRIVER_PICKUP = 'driver_pickup',
  DRIVER_DROPOFF = 'driver_dropoff',
}

export enum LocalRideCardAction {
  SELECT = 'select',
  VIEW_DETAILS = 'view_details',
}

export enum PaymentStatus {
  IDLE = 'IDLE',
  CREATING_ORDER = 'CREATING_ORDER',
  PAYMENT_INITIATED = 'PAYMENT_INITIATED',
  CHECKOUT_OPEN = 'CHECKOUT_OPEN',
  VERIFYING = 'VERIFYING',
  PAID = 'PAID',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
}

export enum BookingPaymentStatus {
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
  REJECTED = 'REJECTED',
}

export enum PaymentCurrency {
  INR = 'INR',
}

export enum RazorpayErrorCode {
  PAYMENT_CANCELLED = 0,
  NETWORK_ERROR = 2,
}

export enum BoardingOtpStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  INVALID = 'INVALID',
  LOCKED = 'LOCKED',
  EXPIRED = 'EXPIRED',
}

export enum TripCheckInStatus {
  WAITING = 'WAITING',
  CHECKED_IN = 'CHECKED_IN',
  COMPLETED = 'COMPLETED',
  NO_SHOW = 'NO_SHOW',
}

export enum BoardedBy {
  PASSENGER = 'PASSENGER',
  DRIVER = 'DRIVER',
}

export enum RideCheckInNotificationType {
  PASSENGER_CHECKED_IN = 'PASSENGER_CHECKED_IN',
  RIDE_STARTED = 'RIDE_STARTED',
  RIDE_COMPLETED = 'RIDE_COMPLETED',
}

export enum CheckInRole {
  DRIVER = 'DRIVER',
  PASSENGER = 'PASSENGER',
}

export enum PassbookDirection {
  CREDIT = 'CREDIT',
  DEBIT = 'DEBIT',
  INFO = 'INFO',
}

export enum PassbookEntryType {
  PAYMENT = 'PAYMENT',
  REFUND = 'REFUND',
  EARNING = 'EARNING',
  NO_SHOW = 'NO_SHOW',
  FEE = 'FEE',
}

export enum UserType {
  CUSTOMER = 'CUSTOMER',
  VENDOR = 'VENDOR',
  DRIVER = 'DRIVER',
}

