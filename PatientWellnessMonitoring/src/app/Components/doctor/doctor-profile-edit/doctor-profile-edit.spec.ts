import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorProfileEdit } from './doctor-profile-edit';

describe('DoctorProfileEdit', () => {
  let component: DoctorProfileEdit;
  let fixture: ComponentFixture<DoctorProfileEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoctorProfileEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoctorProfileEdit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
