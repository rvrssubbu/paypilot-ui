export interface Merchant {
  merchantId?: string;

  businessName: string;

  businessCategory: string;

  email: string;

  phone: string;

  settlementPreference: string;

  kycStatus?: string;
}
