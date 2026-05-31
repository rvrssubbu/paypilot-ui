import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObservabilityDashboard } from './observability-dashboard';

describe('ObservabilityDashboard', () => {
  let component: ObservabilityDashboard;
  let fixture: ComponentFixture<ObservabilityDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObservabilityDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(ObservabilityDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
