import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-task-submit-confirmation',
  imports: [],
  templateUrl: './task-submit-confirmation.html',
  styleUrl: './task-submit-confirmation.css',
})
export class TaskSubmitConfirmation {
  @Input() message = 'Are you sure you want to update the status of task?';
  @Output() confirmed = new EventEmitter<boolean>();

  onConfirm() {
    this.confirmed.emit(true);
  }

  onCancel() {
    this.confirmed.emit(false);
  }
}
