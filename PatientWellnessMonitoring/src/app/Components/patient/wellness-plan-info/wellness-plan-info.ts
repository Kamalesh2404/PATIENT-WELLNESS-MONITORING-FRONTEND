import { Component, Input } from '@angular/core';
import { WellnessPlan } from '../../../Models/WellnessPlan';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-wellness-plan-info',
  imports: [CommonModule],
  templateUrl: './wellness-plan-info.html',
  styleUrl: './wellness-plan-info.css'
})
export class WellnessPlanInfo {
@Input("wellnessPlan") wellnessPlan : WellnessPlan = {} as WellnessPlan;

tasks: string[][] = this.wellnessPlan.tasks;
ngOnInit(){
   this.tasks = this.wellnessPlan.tasks;
 
  
  
}

 
  eachDayTasks: string[] = [];
  setDay(eachDayTasks: string[], i: number) {
    this.eachDayTasks = eachDayTasks;
  }
}
