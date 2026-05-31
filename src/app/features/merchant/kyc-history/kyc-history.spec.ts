import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KycHistory } from './kyc-history';

describe('KycHistory', () => {
  let component: KycHistory;
  let fixture: ComponentFixture<KycHistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KycHistory],
    }).compileComponents();

    fixture = TestBed.createComponent(KycHistory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
