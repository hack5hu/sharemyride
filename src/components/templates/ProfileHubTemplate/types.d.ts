export interface ProfileHubUser {
  name?: string;
  email?: string;
  phoneNumber?: string;
  photoUrl?: string;
  profilePhotoUrl?: string;
  userType?: string;
}

export interface ProfileHubTemplateProps {
  t: unknown;
  user: ProfileHubUser | null;
  isUpdatingAvatar: boolean;
  handleAvatarEdit: () => void;
  navigateToEditProfile: () => void;
  navigateToVehicleDetails: () => void;
  navigateToVendorDrivers?: () => void;
  navigateToTravelPreferences: () => void;
  navigateToPaymentHistory: () => void;
  navigateToSettings: () => void;
  navigateToTermsAndConditions: () => void;
  navigateToPrivacyPolicy: () => void;
  navigateToAboutUs: () => void;
  navigateToHelpAndSupport: () => void;
  navigateToSuggestions: () => void;
  isAvatarModalVisible: boolean;
  setAvatarModalVisible: (visible: boolean) => void;
  handleOpenGallery: () => void;
  handleRemoveAvatar: () => void;
  rating: number;
  rides: number;
  memberSince: number;
  isVerified: boolean;
}
