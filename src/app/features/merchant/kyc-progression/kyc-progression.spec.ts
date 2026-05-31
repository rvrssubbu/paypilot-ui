import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KycProgression } from './kyc-progression';

describe('KycProgression', () => {
  let component: KycProgression;
  let fixture: ComponentFixture<KycProgression>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KycProgression],
    }).compileComponents();

    fixture = TestBed.createComponent(KycProgression);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
