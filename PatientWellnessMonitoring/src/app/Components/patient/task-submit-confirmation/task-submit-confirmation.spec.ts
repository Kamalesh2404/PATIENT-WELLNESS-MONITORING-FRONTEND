import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskSubmitConfirmation } from './task-submit-confirmation';

describe('TaskSubmitConfirmation', () => {
  let component: TaskSubmitConfirmation;
  let fixture: ComponentFixture<TaskSubmitConfirmation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskSubmitConfirmation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaskSubmitConfirmation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
