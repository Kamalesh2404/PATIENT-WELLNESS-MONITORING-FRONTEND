import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientOverview } from './patient-overview';

describe('PatientOverview', () => {
  let component: PatientOverview;
  let fixture: ComponentFixture<PatientOverview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientOverview],
    }).compileComponents();

    fixture = TestBed.createComponent(PatientOverview);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
