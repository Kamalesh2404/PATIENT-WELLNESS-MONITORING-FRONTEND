import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientProfileEdit } from './patient-profile-edit';

describe('PatientProfileEdit', () => {
  let component: PatientProfileEdit;
  let fixture: ComponentFixture<PatientProfileEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientProfileEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatientProfileEdit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
