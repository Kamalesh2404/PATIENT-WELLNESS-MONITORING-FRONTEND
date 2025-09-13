import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientTasks } from './patient-tasks';

describe('PatientTasks', () => {
  let component: PatientTasks;
  let fixture: ComponentFixture<PatientTasks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientTasks]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatientTasks);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
