import { Injectable } from '@angular/core';
import { Merchant } from '../models/merchant.model';

@Injectable({
  providedIn: 'root',
})
export class MerchantService {
  createMerchant(merchant: Merchant) {
    console.log('Calling Merchant API', merchant);

    return true;
  }
}
