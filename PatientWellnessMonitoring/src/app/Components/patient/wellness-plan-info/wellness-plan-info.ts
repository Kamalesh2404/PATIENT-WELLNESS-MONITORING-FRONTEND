import { Component, Input, OnInit } from '@angular/core';
import { WellnessPlan } from '../../../Models/WellnessPlan';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-wellness-plan-info',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wellness-plan-info.html',
  styleUrl: './wellness-plan-info.css',
})
export class WellnessPlanInfo implements OnInit {
  @Input() wellnessPlan: WellnessPlan = {} as WellnessPlan;
  @Input() taskStatuses?: string[][];

  tasks: string[][] = [];
  eachDayTasks: string[] = [];
  eachDayStatuses: string[] = [];
  selectedDayIndex: number | null = null;

  ngOnInit() {
    setTimeout(() => {
      if (this.wellnessPlan && this.wellnessPlan.tasks) {
        this.tasks = this.wellnessPlan.tasks;
        if (this.tasks.length > 0) {
          this.setDay(this.tasks[0], 0);
        }
      }
    }, 500);
  }
  closeInfo() {}
  setDay(eachDayTasks: string[], index: number) {
    this.eachDayTasks = eachDayTasks;
    this.selectedDayIndex = index;
    if (this.taskStatuses && this.taskStatuses[index]) {
      this.eachDayStatuses = this.taskStatuses[index];
    } else {
      this.eachDayStatuses = [];
    }
  }
}
