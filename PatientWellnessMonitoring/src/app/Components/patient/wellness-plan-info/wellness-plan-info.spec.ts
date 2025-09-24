import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WellnessPlanInfo } from './wellness-plan-info';

describe('WellnessPlanInfo', () => {
  let component: WellnessPlanInfo;
  let fixture: ComponentFixture<WellnessPlanInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WellnessPlanInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WellnessPlanInfo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
