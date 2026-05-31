import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MerchantDetail } from './merchant-detail';

describe('MerchantDetail', () => {
  let component: MerchantDetail;
  let fixture: ComponentFixture<MerchantDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MerchantDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(MerchantDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
