import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivityDebug } from './activity-debug';

describe('ActivityDebug', () => {
  let component: ActivityDebug;
  let fixture: ComponentFixture<ActivityDebug>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActivityDebug],
    }).compileComponents();

    fixture = TestBed.createComponent(ActivityDebug);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
