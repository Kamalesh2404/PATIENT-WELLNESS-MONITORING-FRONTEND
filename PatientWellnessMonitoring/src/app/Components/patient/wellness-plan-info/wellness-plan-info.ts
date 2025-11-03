import { Component, Input, OnInit } from '@angular/core';
import { WellnessPlan } from '../../../Models/WellnessPlan';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-wellness-plan-info',
  standalone: true, // Added standalone: true
  imports: [CommonModule],
  templateUrl: './wellness-plan-info.html',
  styleUrl: './wellness-plan-info.css', // Corrected typo styleUrls
})
export class WellnessPlanInfo implements OnInit {
  @Input() wellnessPlan: WellnessPlan = {} as WellnessPlan;

  tasks: string[][] = []; // Initialize as empty, will be set in ngOnInit
  eachDayTasks: string[] = [];
  selectedDayIndex: number | null = 1; // Added to track selected day index

  ngOnInit() {
    // Ensure tasks are populated after @Input() wellnessPlan is available
    if (this.wellnessPlan && this.wellnessPlan.tasks) {
      this.tasks = this.wellnessPlan.tasks;
    }
  }
  closeInfo(){
    
  }

  setDay(eachDayTasks: string[], index: number) {
    this.eachDayTasks = eachDayTasks;
    this.selectedDayIndex = index; // Update the selected index
  }
}
