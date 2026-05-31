import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MerchantService } from '../../../core/services/merchant.service';
import { Merchant } from '../../../core/models/merchant.model';

@Component({
  selector: 'app-merchant-onboarding',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './merchant-onboarding.html',
  styleUrl: './merchant-onboarding.css',
})
export class MerchantOnboarding {
  constructor(private merchantService: MerchantService) {}

  merchant: Merchant = {
    businessName: '',

    businessCategory: '',

    email: '',

    phone: '',

    settlementPreference: '',
  };

  createMerchant() {
    console.log('Merchant Submitted');

    this.merchantService.createMerchant(this.merchant);
  }
}
