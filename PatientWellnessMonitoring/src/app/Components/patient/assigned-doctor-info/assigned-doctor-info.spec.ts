import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignedDoctorInfo } from './assigned-doctor-info';

describe('AssignedDoctorInfo', () => {
  let component: AssignedDoctorInfo;
  let fixture: ComponentFixture<AssignedDoctorInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssignedDoctorInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssignedDoctorInfo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
