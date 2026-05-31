import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MerchantOnboarding } from './merchant-onboarding';

describe('MerchantOnboarding', () => {
  let component: MerchantOnboarding;
  let fixture: ComponentFixture<MerchantOnboarding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MerchantOnboarding],
    }).compileComponents();

    fixture = TestBed.createComponent(MerchantOnboarding);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
