import { TestBed } from '@angular/core/testing';

import { MerchantService } from './merchant.service';

describe('MerchantService', () => {
  let service: MerchantService;

  beforeEach(() => {
    TestBed.configureTestingModule({});

    service = TestBed.inject(MerchantService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create merchant', () => {
    const merchant = {
      businessName: 'Amazon',
      businessCategory: 'Ecommerce',
      email: 'amazon@test.com',
      phone: '9999999999',
      settlementPreference: 'T+1',
    };

    const result = service.createMerchant(merchant);

    expect(result).toBe(true);
  });
});
