export type Locale = 'en' | 'hi';

export interface CommonTranslations {
  save: string;
  edit: string;
  cancel: string;
  done: string;
  loading: string;
  next: string;
  back: string;
  delete: string;
  clear: string;
  confirm: string;
  copied: string;
  pickup: string;
  dropoff: string;
  stop: string;
  vehicle: string;
  pricing: string;
  preferences: string;
  date: string;
  time: string;
  seat: string;
  seats: string;
  shareLiveLocation: string;
  today: string;
  openingMap: string;
  navigatingTo: string;
  addressCopied: string;
  success: string;
  error: string;
  cancelled: string;
}

export interface LoginTranslations {
  brandName: string;
  brandTagline: string;
  phoneLabel: string;
  phonePlaceholder: string;
  phoneError: string;
  getOtp: string;
  otpInfoBox: string;
  noAccount: string;
  signUp: string;
  orContinueWith: string;
  truecallerPrefix: string;
  truecallerSuffix: string;
  truecallerErrorTitle: string;
  truecallerInitFailed: string;
  truecallerLoginFailed: string;
  truecallerUnavailableTitle: string;
  truecallerUnavailableMessage: string;
  truecallerStartError: string;
  truecallerInvalidCredentials: string;
  continueButton: string;
  orDivider: string;
  termsOfService: string;
  privacyPolicy: string;
  termsPrefix: string;
  termsAnd: string;
  termsSuffix: string;
  needHelp: string;
  english: string;
  hindi: string;
  trustVerified: string;
  trustSecure: string;
  trustCommunity: string;
}

export interface OtpVerificationTranslations {
  titlePrefix: string;
  titleHighlight: string;
  screenName: string;
  subtitle: string;
  verifyButton: string;
  verifyingButton: string;
  didNotReceive: string;
  resendNow: string;
  resendIn: string;
  secureAuth: string;
  needHelp: string;
  privacyPolicy: string;
  supportCenter: string;
}

export interface ProfileSetupTranslations {
  headerTitle: string;
  heroTitle: string;
  heroSubtitle: string;
  dobRequiredError: string;
  requiredFieldsError: string;
  identityProfile: string;
  publicPresence: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  dobLabel: string;
  genderLabel: string;
  genderFemale: string;
  genderMale: string;
  genderOther: string;
  locationPreference: string;
  locationPlaceholder: string;
  nearbyOnly: string;
  globalReach: string;
  newsletter: string;
  personalizedSuggestions: string;
  contentPreferences: string;
  interestDigitalArt: string;
  interestSustainableLiving: string;
  interestMinimalism: string;
  interestTypography: string;
  interestTechEthics: string;
  interestArchitecture: string;
  almostThere: string;
  identityVerified: string;
  completeSetup: string;
  footerVersion: string;
  addPhoto: string;
  under18Error: string;
}

export interface ProfileHubTranslations {
  headerTitle: string;
  identityVerified: string;
  proPooler: string;
  rating: string;
  rides: string;
  memberSince: string;
  trustScore: string;
  trustScoreDescr: string;
  accountManagement: string;
  supportLegal: string;
  chooseFromGallery: string;
  removePhoto: string;
  editProfile: string;
  editProfileDescr: string;
  editProfilePic: string;
  identityVerification: string;
  identityVerificationDescr: string;
  travelPreferences: string;
  travelPreferencesDescr: string;
  paymentMethods: string;
  paymentMethodsDescr: string;
  paymentHistoryTitle: string;
  paymentHistoryDesc: string;
  ratingsReviews: string;
  ratingsReviewsDescr: string;
  changePassword: string;
  changePasswordDescr: string;
  helpSupport: string;
  helpSupportDescr: string;
  aboutUs: string;
  aboutUsDescr: string;
  termsPrivacy: string;
  termsConditions: string;
  termsConditionsDescr: string;
  privacyPolicy: string;
  privacyPolicyDescr: string;
  logout: string;
  deleteAccount: string;
  deleteAccountDescr: string;
  navBook: string;
  navPublish: string;
  navMyRides: string;
  navChats: string;
  navProfile: string;
  suggestionsFeedback: string;
  suggestionsFeedbackDescr: string;
}

export interface EditProfileTranslations {
  headerTitle: string;
  successMessage: string;
  updatePhoto: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  dobLabel: string;
  genderLabel: string;
  bioLabel: string;
  bioPlaceholder: string;
  cancel: string;
  saveChanges: string;
  fullNameRequired: string;
  fullNameMin: string;
  emailRequired: string;
  emailInvalid: string;
  phoneRequired: string;
  phoneInvalid: string;
  dobRequired: string;
  genderRequired: string;
  bioMax: string;
}

export interface DummyContentTranslations {
  aboutTitle: string;
  aboutBody: string;
  helpTitle: string;
  helpBody: string;
  termsTitle: string;
  termsBody: string;
  emailUs: string;
}

export interface TravelPreferencesTranslations {
  headerTitle: string;
  heroTitle: string;
  heroSubtitle: string;
  nonSmoking: string;
  nonSmokingDescr: string;
  womenOnly: string;
  womenOnlyDescr: string;
  musicPreference: string;
  bollywood: string;
  pop: string;
  jazz: string;
  podcast: string;
  silence: string;
  any: string;
  luggageAllowed: string;
  petFriendly: string;
  manualApproval: string;
  manualApprovalDescr: string;
  waitingTime: string;
  waitingTimeDescr: string;
  savePreferences: string;
  enabled: string;
  disabled: string;
}

export interface VehicleDetailsTranslations {
  headerTitle: string;
  heroTitle: string;
  heroSubtitle: string;
  basicIdentity: string;
  vehicleCompany: string;
  companyPlaceholder: string;
  carModel: string;
  modelPlaceholder: string;
  technicalSpecs: string;
  numberPlate: string;
  platePlaceholder: string;
  vehicleType: string;
  appearance: string;
  manufacturingYear: string;
  color: string;
  colorPlaceholder: string;
  saveVehicle: string;
  successMessage: string;
  car: string;
  sedan: string;
  suv: string;
  hatchback: string;
  bike: string;
  capacity: string;
  seaterCount: string;
  seater5: string;
  seater7: string;
  deleteVehicleTitle: string;
  deleteVehicleConfirmMsg: string;
  garageTitle: string;
  garageSubtitle: string;
  noVehiclesTitle: string;
  noVehiclesSubtitle: string;
  addNewVehicle: string;
}

export interface ChatTranslations {
  headerTitle: string;
  searchPlaceholder: string;
  recentMessages: string;
  noMessages: string;
  newMessage: string;
  rideLabel: string;
  yesterday: string;
  activeDrivers: string;
  locationShared: string;
  safetyMsg: string;
  emptyTitle: string;
  emptyDescription: string;
  sendFailedTitle: string;
  sendFailedMessage: string;
  connecting: string;
  offline: string;
  tapToReconnect: string;
}

export interface RideDetailsTranslations {
  headerTitle: string;
  cancellationReasonTitle: string;
  liveTracking: string;
  pickupLabel: string;
  stopLabel: string;
  destinationLabel: string;
  estimatedArrival: string;
  minsAway: string;
  totalFare: string;
  verified: string;
  otherRiders: string;
  spotsLeft: string;
  coRider: string;
  joiningAt: string;
  trustTitle: string;
  trustDescription: string;
  cancelRide: string;
  chat: string;
  myRide: string;
  groupChat: string;
  timelineTitle: string;
  fetchingDetails: string;
  cancelBooking: string;
  selectSeat: string;
  ridesLabel: string;
  bookingTotal: string;
  seatsLabel: string;
  seatLabel: string;
  paymentLabel: string;
  cashLabel: string;
  paymentReceiptTitle: string;
  paidStatusLabel: string;
  downloadInvoice: string;
  invoiceSharedMessage: string;
  raisePaymentDispute: string;
  disputeSummaryPrefix: string;
  disputeDescriptionTemplate: string;
  passengers: string;
  driver: string;
  seatsLeft: string;
  journeyComfort: string;
  journeyItinerary: string;
  yourFare: string;
  perSeatNote: string;
  smokeFree: string;
  petsWelcome: string;
  luggageOk: string;
  ladiesOnly: string;
  approvalRequired: string;
  instantBooking: string;
  vibes: string;
  date: string;
  time: string;
  duration: string;
  seatsLeftLabel: string;
  assignedVehicle: string;
  compactSedan: string;
  premiumSuv: string;
  swiftBike: string;
  standardVehicle: string;
  passengerDetailsTitle: string;
  fellowTravelersTitle: string;
  noPassengersBooked: string;
  noCoRidersYet: string;
  seatLabelSingular: string;
  seatsLabelPlural: string;
  reportSuccessTitle: string;
  reportSuccessMessage: string;
}

export interface CancelRideTranslations {
  title: string;
  subtitle: string;
  reasonDriverFar: string;
  reasonChangedMind: string;
  reasonCheaperRide: string;
  reasonWaitLong: string;
  reasonOther: string;
  confirmCancel: string;
  cancelling: string;
  keepRide: string;
  otherReasonPlaceholder: string;
  reasonPlansChanged: string;
  reasonAlternative: string;
  reasonUncomfortable: string;
  reasonNotAvailable: string;
  successMessage: string;
  errorMessage: string;
}

export interface LocationSelectionTranslations {
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  subtitle: string;
  heroBadge: string;
  startLabel: string;
  startPlaceholder: string;
  destinationLabel: string;
  destinationPlaceholder: string;
  continueJourney: string;
  contextualInfo: string;
  recentRidesTitle: string;
  minDistanceError: string;
  minDistanceErrorTitle: string;
  localTab: string;
  intercityTab: string;
  minDistanceErrorIntracity: string;
}

export interface MapPickerTranslations {
  title: string;
  searchPlaceholder: string;
  setPickup: string;
  setDestination: string;
  setStop: string;
  selectedArea: string;
  selectLocation: string;
  recentSearches: string;
  locating: string;
  pleaseWait: string;
}

export interface RouteSelectionTranslations {
  headerTitle: string;
  stepIndicator: string;
  title: string;
  subtitle: string;
  recommended: string;
  trustBadge: string;
  continue: string;
}

export interface MiddleStopsTranslations {
  headerTitle: string;
  stepIndicator: string;
  title: string;
  subtitle: string;
  startPointLabel: string;
  stopLabel: string;
  addMiddleStop: string;
  addMiddleStopSub: string;
  destinationLabel: string;
  optimizedRoute: string;
  continue: string;
  duplicateStopTitle: string;
  duplicateStopMsg: string;
}

export interface MiddleStopMapTranslations {
  headerTitle: string;
  stepIndicator: string;
  searchPlaceholder: string;
  whereWillYouStop: string;
  addingStopsIncreasesInfo: string;
  suggestedStoppages: string;
  popular: string;
  quickExit: string;
  recentHistory: string;
  currentRoute: string;
  selectedStop: string;
  addedStops: string;
  continue: string;
  distanceFromRoute: string;
  tooFarFromRoute: string;
  tooFarFromRouteMsg: string;
  selectOnMap: string;
  confirmStop: string;
}

export interface DateSelectionTranslations {
  headerTitle: string;
  stepIndicator: string;
  title: string;
  subtitle: string;
  currentLabel: string;
  daysOfWeek: string[];
  selectedDate: string;
  noneSelected: string;
  next: string;
  datesSelected: string;
}

export interface TimeSelectionTranslations {
  headerTitle: string;
  stepIndicator: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  selectedTimeLabel: string;
  formatLabel: string;
  arrivalNote: string;
  continue: string;
}

export interface RequestTypeTranslations {
  headerTitle: string;
  title: string;
  subtitle: string;
  instantBookingTitle: string;
  instantBookingSubtitle: string;
  requestReviewTitle: string;
  requestReviewSubtitle: string;
  proTipTitle: string;
  proTipText: string;
  continueButton: string;
}

export interface SummaryPublishTranslations {
  headerTitle: string;
  title: string;
  subtitle: string;
  departureLabel: string;
  arrivalLabel: string;
  vehicleLabel: string;
  availabilityLabel: string;
  ridePreferencesLabel: string;
  noSmoking: string;
  petsAllowed: string;
  chillMusic: string;
  publishRideButton: string;
  termsText1: string;
  termsLink: string;
  termsText2: string;
  routeSummaryLabel: string;
  departureScheduleLabel: string;
  addVehicleLabel: string;
  addPreferencesLabel: string;
  approvalRequired: string;
  instantBooking: string;
}

export interface SplashTranslations {
  appName: string;
  subtitle: string;
  loadingText: string;
}

export interface ActiveRideBannerTranslations {
  aboutToStartTitle: string;
  inProgressTitle: string;
  driverSubtitle: string;
  passengerSubtitle: string;
  driverActionButton: string;
  passengerActionButton: string;
  slideHint: string;
}

export interface ActiveRideDriverTranslations {
  screenTitle: string;
  nextStopLabel: string;
  distanceLabel: string;
  etaLabel: string;
  distanceValue: string;
  etaValue: string;
  stopsTitle: string;
  pickupSubtitle: string;
  batteryRemaining: string;
  safetyCenter: string;
  callUser: string;
  chatUser: string;
  copyLocation: string;
  copiedLocation: string;
  openInMap: string;
  seatsCount: string;
  seatsCountPlural: string;
  verifiedVehicle: string;
  pickupSummary: string;
  passengersToPickup: string;
  atStop: string;
  defaultDestination: string;
}

export interface ActiveRidePassengerTranslations {
  screenTitle: string;
  driverArrivingIn: string;
  mins: string;
  min: string;
  distanceLabel: string;
  driverTitle: string;
  vehicleTitle: string;
  chat: string;
  call: string;
  timelineTitle: string;
  yourPickup: string;
  expectedTime: string;
  finalDestination: string;
  safetyEmergencyCenter: string;
  arrivingAt: string;
  copyLocation: string;
  copiedLocation: string;
  openInMap: string;
}

export interface BoardingOtpTranslations {
  driverCardTitle: string;
  driverCardSubtitle: string;
  passengerCardTitle: string;
  passengerCardSubtitle: string;
  loadingOtp: string;
  copyOtp: string;
  refreshOtp: string;
  refreshingOtp: string;
  retryLabel: string;
  verifyButton: string;
  verifyingButton: string;
  verifiedTitle: string;
  verifiedSubtitle: string;
  verifiedAtLabel: string;
  verifiedProgress: string;
  passengersStatusTitle: string;
  noPassengersYet: string;
  enteredOtpValue: string;
  waitingForOtp: string;
  statusVerified: string;
  statusPending: string;
  statusInvalid: string;
  statusLocked: string;
  statusExpired: string;
  statusLockedDetail: string;
  statusExpiredDetail: string;
  invalidOtpError: string;
  attemptsRemaining: string;
  otpCopiedTitle: string;
  otpCopiedMessage: string;
  otpRefreshedMessage: string;
  bookingNotFound: string;
  callingUnavailable: string;
  mapOpenError: string;
  startRideButton: string;
  startingRideButton: string;
  rideStartedTitle: string;
  rideStartedMessage: string;
  endRideButton: string;
  endingRideButton: string;
  rideCompletedTitle: string;
  rideCompletedMessage: string;
  markedInCarLabel: string;
  seatLabel: string;
  checkedInByDriver: string;
  checkedInByPassenger: string;
  checkInProgress: string;
  checkInDisabledMessage: string;
  tripWaiting: string;
  tripCheckedIn: string;
  tripCompleted: string;
  tripNoShow: string;
  checkInButton: string;
  checkingInButton: string;
}

export interface Translations {
  common: CommonTranslations;
  login: LoginTranslations;
  otpVerification: OtpVerificationTranslations;
  profileSetup: ProfileSetupTranslations;
  profileHub: ProfileHubTranslations;
  editProfile: EditProfileTranslations;
  dummyContent: DummyContentTranslations;
  travelPreferences: TravelPreferencesTranslations;
  vehicleDetails: VehicleDetailsTranslations;
  chat: ChatTranslations;
  rideDetails: RideDetailsTranslations;
  cancelRide: CancelRideTranslations;
  locationSelection: LocationSelectionTranslations;
  mapPicker: MapPickerTranslations;
  routeSelection: RouteSelectionTranslations;
  middleStops: MiddleStopsTranslations;
  middleStopMap: MiddleStopMapTranslations;
  dateSelection: DateSelectionTranslations;
  timeSelection: TimeSelectionTranslations;
  seatSelection: SeatSelectionTranslations;
  priceSelection: PriceSelectionTranslations;
  requestType: RequestTypeTranslations;
  summaryPublish: SummaryPublishTranslations;
  publishSuccess: PublishSuccessTranslations;
  bookRideInfo: BookRideInfoTranslations;
  availableRides: AvailableRidesTranslations;
  localRideResults: LocalRideResultsTranslations;
  rideFilters: RideFiltersTranslations;
  rideInformation: RideInformationTranslations;
  selectSeat: SelectSeatTranslations;
  bookingSummary: BookingSummaryTranslations;
  paymentHistory: PaymentHistoryTranslations;
  cancelBookingPolicy: CancelBookingPolicyTranslations;
  bookingConfirmed: BookingConfirmedTranslations;
  settings: SettingsTranslations;
  myRides: MyRidesTranslations;
  userProfileDetail: UserProfileDetailTranslations;
  chatLocation: ChatLocationTranslations;
  developer: DeveloperTranslations;
  rideRoute: RideRouteTranslations;
  notification: NotificationTranslations;
  reportIssue: ReportIssueTranslations;
  splash: SplashTranslations;
  rating: RatingTranslations;
  otaUpdate: OtaUpdateTranslations;
  suggestions: SuggestionsTranslations;
  activeRideBanner: ActiveRideBannerTranslations;
  activeRideDriver: ActiveRideDriverTranslations;
  activeRidePassenger: ActiveRidePassengerTranslations;
  vendor: VendorTranslations;
  editRide: EditRideTranslations;
  boardingOtp: BoardingOtpTranslations;
}

export interface NotificationTranslations {
  defaultSuccessTitle: string;
  defaultSuccessMessage: string;
  defaultErrorTitle: string;
  defaultErrorMessage: string;
  defaultInfoTitle: string;
  defaultWarningTitle: string;
  welcomeSuccessTitle: string;
  welcomeBack: string;
  profilePhotoUpdated: string;
  bookingAccepted: string;
  bookingRejected: string;
  vehicleRemoved: string;
  vehicleRemoveError: string;
  mapOpenError: string;
  activeBookingOverlap: string;
  paymentCancelledTitle: string;
  paymentCancelledMessage: string;
  paymentTimeoutTitle: string;
  paymentTimeoutMessage: string;
  paymentFailedTitle: string;
  paymentFailedMessage: string;
  paymentVerifying: string;
  paymentVerificationFailed: string;
  paymentConfigMissing: string;
  invalidPaymentAmount: string;
}

export interface RideRouteTranslations {
  title: string;
  locationDetails: string;
  openInGoogleMaps: string;
  openInAppleMaps: string;
}

export interface UserProfileDetailTranslations {
  headerTitle: string;
  verifiedMember: string;
  preferences: string;
  vehicleInfo: string;
  viewRatings: string;
  recentReviews: string;
  reportUser: string;
  rideCountLabel: string;
  bioTitle: string;
  defaultBio: string;
}

export interface MyRidesTranslations {
  headerTitle: string;
  upcomingTab: string;
  draftsTab: string;
  completedTab: string;
  newRequestsTitle: string;
  pendingBadge: string;
  publishedRidesTitle: string;
  draftsTitle: string;
  clearAll: string;
  completedTitle: string;
  requestsTab: string;
  noUpcomingTitle: string;
  noUpcomingDesc: string;
  noRequestsTitle: string;
  noRequestsDesc: string;
  noDraftsTitle: string;
  noDraftsDesc: string;
  noCompletedTitle: string;
  noCompletedDesc: string;
  cancelRideAlertTitle: string;
  cancelRideAlertMsg: string;
  cancelRideConfirm: string;
  cancelRideKeep: string;
  deleteDraftAlertTitle: string;
  deleteDraftAlertMsg: string;
  deleteDraftConfirm: string;
  deleteDraftCancel: string;
  clearDraftsAlertTitle: string;
  clearDraftsAlertMsg: string;
  clearDraftsConfirm: string;
  clearDraftsCancel: string;
  startsIn: string;
  started: string;
  mins: string;
  hours: string;
  completedStatus: string;
  requestPending: string;
  rideConfirmed: string;
  archiveTab: string;
  noArchiveTitle: string;
  cancelRideError: string;
  noArchiveDesc: string;
  confirmedStatus: string;
  pendingStatus: string;
  youAreDriver: string;
  yourVehicle: string;
  vehicleDetails: string;
}

export interface SettingsTranslations {
  headerTitle: string;
  appName: string;
  notifications: string;
  pushNotifications: string;
  pushNotificationsDesc: string;
  appearance: string;
  theme: string;
  lightMode: string;
  darkMode: string;
  darkModeToggle: string;
  preferences: string;
  language: string;
  languageEn: string;
  languageHi: string;
  region: string;
  emailSettings: string;
  promotions: string;
  rideReceipts: string;
  accountSecurity: string;
  logout: string;
  logoutConfirmTitle: string;
  logoutConfirmMessage: string;
  logoutConfirmButton: string;
  logoutConfirmCancel: string;
  deleteAccount: string;
  deleteAccountConfirmTitle: string;
  deleteAccountConfirmMessage: string;
  deleteAccountConfirmButton: string;
  deleteAccountConfirmCancel: string;
  version: string;
}

export interface PaymentHistoryTranslations {
  headerTitle: string;
  loadingText: string;
  emptyTitle: string;
  emptyDesc: string;
  downloadInvoice: string;
  raiseDispute: string;
  bookingIdLabel: string;
  paymentIdLabel: string;
  seatsLabel: string;
  hostLabel: string;
}

export interface BookingSummaryTranslations {
  headerTitle: string;
  priceSummaryTitle: string;
  seatSummary: string;
  paymentMethodTitle: string;
  paymentMethodSubtitle: string;
  confirmAndPay: string;
  recoveryTitle: string;
  recoveryMessage: string;
  recoveryReference: string;
  recoveryUnavailable: string;
  checkStatus: string;
  later: string;
  fareUpdated: string;
  paymentClosed: string;
  checkoutUnavailable: string;
}

export interface CancelBookingPolicyTranslations {
  headerTitle: string;
  policyTitle: string;
  policySubtitle: string;
  estimatedRefundLabel: string;
  refundSummary: string;
  tier6Plus: string;
  tier4To6: string;
  tier2To4: string;
  tier1To2: string;
  tierUnder1: string;
  tierAfterStart: string;
  rebookedNote: string;
  checkedInNote: string;
  varyNote: string;
  reasonTitle: string;
  reasonPlansChanged: string;
  reasonFoundAnother: string;
  reasonDriverDelay: string;
  reasonWrongBooking: string;
  reasonOther: string;
  otherPlaceholder: string;
  confirmButton: string;
  keepBookingButton: string;
}

export interface BookingConfirmedTranslations {
  successTitle: string;
  successSubtitle: string;
  boardingNoticeTitle: string;
  boardingNoticeText: string;
  rideDetailsTitle: string;
  paymentReferenceLabel: string;
  driverLabel: string;
  verifiedLabel: string;
  pickupTimeLabel: string;
  arrivingIn: string;
  seatNumberLabel: string;
  seatsBookedLabel: string;
  confirmedStatusLabel: string;
  paymentSuccessTitle: string;
  paymentPaidAmount: string;
  windowPreference: string;
  safetyGuardTitle: string;
  safetyGuardSubtitle: string;
  primaryCTA: string;
  secondaryCTA: string;
  plateLabel: string;
  carbonNeutralTransit: string;
  brandTitle: string;
  seatPositions: {
    driver: string;
    frontPassenger: string;
    middleLeft: string;
    middleCenter: string;
    middleRight: string;
    backLeft: string;
    backCenter: string;
    backRight: string;
    defaultSeat: string;
  };
}

export interface BookRideInfoTranslations {
  heroTitle: string;
  heroSubtitle: string;
  pickupLabel: string;
  pickupPlaceholder: string;
  destinationLabel: string;
  destinationPlaceholder: string;
  travelDateLabel: string;
  datePlaceholder: string;
  peopleCountLabel: string;
  peopleCountSub: string;
  searchButton: string;
  recentSearchesTitle: string;
  clearAll: string;
  trustTitle: string;
  trustDescription: string;
  brandName: string;
  local: string;
  intercity: string;
  cityToCityTitle: string;
  cityToCitySubtitle: string;
  withinCityTitle: string;
  withinCitySubtitle: string;
  localServiceArea: string;
  requestLocalPartner: string;
  searchRadiusLabel: string;
  searchRadiusSub: string;
  searchRadiusUnit: string;
}

export interface AvailableRidesTranslations {
  heroTitle: string;
  heroSubtitle: string;
  timeFilterLabel: string;
  noSmokingFilterLabel: string;
  ladiesOnlyFilterLabel: string;
  topRatedFilterLabel: string;
  frequentCoRiderBadge: string;
  perSeatLabel: string;
  seatsLeftLabel: string;
  bookButton: string;
  detailsButton: string;
  stopLabel: string;
  searchSummaryDate: string;
  searchSummarySeats: string;
  driverRides: string;
  kmFromPickup: string;
  durationValue: string;
  fetchingRides: string;
  noRidesFoundTitle: string;
  noRidesFoundDesc: string;
}

export interface LocalRideResultsTranslations {
  title: string;
  walkToPickup: string;
  walkFromDropoff: string;
  noRidesFound: string;
  noRidesSub: string;
  viewDetails: string;
  seatsAvailable: string;
  requestLocalPartner: string;
  estimatedPickup: string;
  routeOverview: string;
}

export interface RideFiltersTranslations {
  title: string;
  proximityTitle: string;
  nearPickup: string;
  nearDropoff: string;
  departureTimeTitle: string;
  preferencesTitle: string;
  seatAvailabilityTitle: string;
  seatsRequiredLabel: string;
  applyFilters: string;
  clearAll: string;
  noSmoking: string;
  ladiesOnly: string;
  verifiedDrivers: string;
  petFriendly: string;
  luggageAllowed: string;
  timeSlot04: string;
  timeSlot48: string;
  timeSlot812: string;
  timeSlot1216: string;
  timeSlot1620: string;
  timeSlot2024: string;
  searchRadiusTitle: string;
  searchRadiusUnit: string;
}

export interface RideInformationTranslations {
  title: string;
  distanceRemaining: string;
  driverInfoTitle: string;
  carInfoTitle: string;
  timelineTitle: string;
  rulesTitle: string;
  amenitiesTitle: string;
  fareDetailsTitle: string;
  seatFareLabel: string;
  serviceFeeLabel: string;
  sustainabilityFeeLabel: string;
  bookSeatButton: string;
  guidelinesNote: string;
  noSmoking: string;
  petsAllowed: string;
  freeWifi: string;
  usbCharging: string;
  fellowTravelers: string;
  journeyComfort: string;
  seatsOpen: string;
  departure: string;
  journey: string;
  seatsLeft: string;
}

export interface SelectSeatTranslations {
  title: string;
  subtitle: string;
  headerTitle: string;
  driverLabel: string;
  verifiedVehicle: string;
  arrivingIn: string;
  estimatedFare: string;
  legendAvailable: string;
  legendSelected: string;
  legendBooked: string;
  legendOccupied: string;
  selectVehicleFirst: string;
  yourVehicles: string;
  summaryTitle: string;
  seatSelected: string;
  seatsSelected: string;
  totalPayable: string;
  continue: string;
  holdTimerNote: string;
  pickSeatToContinue: string;
  bookMySeat: string;
  payAndBook: string;
  paymentDescription: string;
}

export interface PublishSuccessTranslations {
  headerTitle: string;
  title: string;
  subtitle: string;
  boardingNoticeTitle: string;
  boardingNoticeText: string;
  infoTitle: string;
  infoText: string;
  primaryCTA: string;
  secondaryCTA: string;
}

export interface PriceSelectionTranslations {
  headerTitle: string;
  title: string;
  subtitle: string;
  basePriceLabel: string;
  recommendedBadge: string;
  frontSeatPremiumTitle: string;
  frontSeatPremiumDesc: string;
  premiumAmountLabel: string;
  maxLimitNote: string;
  multiStopTitle: string;
  multiStopSubtitle: string;
  customizePricing: string;
  continueButton: string;
  segmentSheetTitle: string;
  segmentSheetSubtitle: string;
  segmentLabel: string;
  minPriceLabel: string;
  maxPriceLabel: string;
  cancelButton: string;
  saveButton: string;
  frontSeatProjectedLabel: string;
  perSeatPrice: string;
  basePlusPremium: string;
  intracitySubtitle: string;
  intracityBadge: string;
}

export interface SeatSelectionTranslations {
  headerTitle: string;
  title: string;
  subtitle: string;
  seatSelected: string;
  seatsSelected: string;
  selectVehicleFirst: string;
  yourVehicles: string;
  fiveSeater: string;
  sevenSeater: string;
  driverLabel: string;
  legendSelected: string;
  legendAvailable: string;
  legendOccupied: string;
  seatsOffering: string;
  estEarnings: string;
  continue: string;
}

export interface DeveloperTranslations {
  networkLogsTitle: string;
  noLogsTitle: string;
  noLogsDesc: string;
  clear: string;
  close: string;
  requestDetails: string;
  overview: string;
  requestHeaders: string;
  requestBody: string;
  responseHeaders: string;
  responseBody: string;
  pending: string;
  noBody: string;
  noHeaders: string;
  copyCurl: string;
}

export interface ReportIssueTranslations {
  title: string;
  whatHappenedTitle: string;
  whatHappenedSubtitle: string;
  categoryInappropriateBehaviour: string;
  categoryHarassment: string;
  categoryFakeProfile: string;
  categoryUnsafeDriving: string;
  categoryNoShow: string;
  categorySpam: string;
  categoryOther: string;
  categoryWrongRoute: string;
  categoryOvercharging: string;
  categoryDriverNoShow: string;
  categoryVehicleCondition: string;
  tellUsMoreTitle: string;
  tellUsMoreSubtitle: string;
  placeholder: string;
  safetyExcellentTeam: string;
  submitReport: string;
  cancel: string;
}

export interface ChatLocationTranslations {
  headerTitle: string;
  shareLiveLocation: string;
  shareLiveLocationDesc: string;
  sendCurrentLocation: string;
  sendCurrentLocationDesc: string;
  nearbyPlaces: string;
  searchPlaceholder: string;
  gpsModalTitle: string;
  gpsModalMessage: string;
  enableGps: string;
  gpsBannerMessage: string;
  gpsSettingsPathAndroid: string;
  gpsSettingsPathIos: string;
  loadingCurrentLocation: string;
  locationDisclosureTitle: string;
  locationDisclosureMessage: string;
  agree: string;
}

export interface RatingTranslations {
  title: string;
  subtitle: string;
  submitButton: string;
  submittingButton: string;
  successTitle: string;
  successMessage: string;
  ratingRequired: string;
  reviewPlaceholder: string;
  rateUser: string;
  cameOnTime: string;
  ridingExperience: string;
  talkingExperience: string;
  cleanliness: string;
  behavior: string;
  overall: string;
  ratingCardTitle: string;
  ratingCardSubtitle: string;
  rateButtonText: string;
  ratedStatus: string;
  bannerDriverTitle: string;
  bannerPassengerTitle: string;
  bannerDriverSubtitle: string;
  bannerPassengerSubtitle: string;
  bannerDismissAccessibility: string;
  defaultTripLabel: string;
  defaultDriverName: string;
  rateShortLabel: string;
  rateDriverShort: string;
  rateRidersShort: string;
  pendingCountLabel: string;
  pendingRidesCountLabel: string;
}

export interface SuggestionsTranslations {
  title: string;
  submitTab: string;
  historyTab: string;
  categoryLabel: string;
  categoryFeature: string;
  categoryBug: string;
  categoryPayment: string;
  categoryImprovement: string;
  categoryOther: string;
  summaryLabel: string;
  summaryPlaceholder: string;
  descriptionLabel: string;
  descriptionPlaceholder: string;
  screenshotsLabel: string;
  screenshotsDescription: string;
  addPhoto: string;
  submitButton: string;
  submittingButton: string;
  validationErrorCategory: string;
  validationErrorSummary: string;
  validationErrorDescription: string;
  successTitle: string;
  successMessage: string;
  ticketNumber: string;
  ticketStatusOpen: string;
  ticketStatusInProgress: string;
  ticketStatusResolved: string;
  ticketStatusUnderReview: string;
  ticketCreatedOn: string;
  updatesLabel: string;
  noTicketsTitle: string;
  noTicketsMessage: string;
}

export interface OtaUpdateTranslations {
  title: string;
  message: string;
  confirmBtn: string;
}

export interface VendorTranslations {
  menuTitle: string;
  menuSubtitle: string;
  assignedDriverTitle: string;
  assignedDriverSubtitle: string;
  selectDriverHeader: string;
  searchPlaceholder: string;
  loadingDrivers: string;
  driveMyselfTitle: string;
  driveMyselfSubtitle: string;
  mePlaceholder: string;
  noMatchingTitle: string;
  noMatchingDesc: string;
  busyForTime: string;
  continueLabel: string;
  doneLabel: string;
  addDriverTitle: string;
  editDriverTitle: string;
  driverNamePlaceholder: string;
  driverPhonePlaceholder: string;
  saveChanges: string;
  cancel: string;
  noDriversTitle: string;
  noDriversDesc: string;
  driversCountLabel: string;
  upcomingRidesSuffix: string;
  removeModalTitle: string;
  removeModalMessage: string;
  removeLabel: string;
  removingLabel: string;
  errorLoadDrivers: string;
  errorNameRequired: string;
  errorInvalidPhone: string;
  errorSaveDriver: string;
  errorRemoveDriver: string;
  successAddedTitle: string;
  successAddedMessage: string;
  successUpdatedTitle: string;
  successUpdatedMessage: string;
  successRemovedTitle: string;
  successRemovedMessage: string;
  cannotRemoveTitle: string;
}

export interface EditRideTranslations {
  headerTitle: string;
  editAction: string;
  lockedNotice: string;
  seatsTitle: string;
  seatsSubtitle: string;
  bookedSeatsHint: string;
  capacityWarning: string;
  driverTitle: string;
  driverSubtitle: string;
  seatSingular: string;
  seatPlural: string;
  saveChanges: string;
  saving: string;
  successTitle: string;
  successMessage: string;
  errorMessage: string;
}
