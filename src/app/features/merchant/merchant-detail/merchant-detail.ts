import { Component } from '@angular/core';
import { Merchant } from '../../../core/models/merchant.model';

@Component({
  selector: 'app-merchant-detail',
  imports: [],
  templateUrl: './merchant-detail.html',
  styleUrl: './merchant-detail.css',
})
export class MerchantDetail {
  merchant: Merchant = {
    merchantId: 'M1001',
    businessName: 'Amazon',
    businessCategory: 'Ecommerce',
    email: 'amazon@test.com',
    phone: '9999999999',
    settlementPreference: 'T+1',
    kycStatus: 'PENDING',
  };
}
