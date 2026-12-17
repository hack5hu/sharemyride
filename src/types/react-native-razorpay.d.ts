declare module 'react-native-razorpay' {
  export interface RazorpayPrefill {
    name?: string;
    email?: string;
    contact?: string;
  }

  export interface RazorpayTheme {
    color?: string;
    hide_topbar?: boolean;
  }

  export interface RazorpayModalOptions {
    backdropclose?: boolean;
    escape?: boolean;
    handleback?: boolean;
    confirm_close?: boolean;
    ondismiss?: () => void;
    animation?: boolean;
  }

  export interface RazorpayReadonlyOptions {
    email?: boolean;
    contact?: boolean;
    name?: boolean;
  }

  export interface RazorpayHiddenOptions {
    email?: boolean;
    contact?: boolean;
  }

  export interface RazorpayOptions {
    key: string;
    amount: number | string;
    currency?: string;
    checkout_config_id?: string;
    name?: string;
    description?: string;
    image?: string;
    order_id?: string;
    prefill?: RazorpayPrefill;
    notes?: Record<string, string>;
    theme?: RazorpayTheme;
    modal?: RazorpayModalOptions;
    subscription_id?: string;
    subscription_card_change?: boolean;
    recurring?: boolean | string;
    callback_url?: string;
    redirect?: boolean;
    customer_id?: string;
    remember_customer?: boolean;
    timeout?: number;
    readonly?: RazorpayReadonlyOptions;
    hidden?: RazorpayHiddenOptions;
  }

  export interface PaymentSuccessData {
    razorpay_payment_id: string;
    razorpay_order_id?: string;
    razorpay_signature?: string;
  }

  export interface PaymentErrorMetadata {
    order_id?: string;
    payment_id?: string;
  }

  export interface PaymentErrorData {
    code: number;
    description: string;
    source?: string;
    step?: string;
    reason?: string;
    metadata?: PaymentErrorMetadata;
    details?: Record<string, unknown>;
  }

  export interface ExternalWalletData {
    external_wallet: string;
  }

  export default class RazorpayCheckout {
    static open(
      options: RazorpayOptions,
      successCallback?: (data: PaymentSuccessData) => void,
      errorCallback?: (error: PaymentErrorData) => void,
    ): Promise<PaymentSuccessData>;

    static onExternalWalletSelection(
      externalWalletCallback: (data: ExternalWalletData) => void,
    ): void;
  }
}
