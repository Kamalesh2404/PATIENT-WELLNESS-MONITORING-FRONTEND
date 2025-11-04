import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { DoctorService } from '../../../Services/doctor-service';
import { WellnessPlan } from '../../../Models/WellnessPlan';
import { WellnessPlanInfo } from '../../patient/wellness-plan-info/wellness-plan-info';
import { ApiResponse } from '../../../Models/ApiResponse';
import { PatientOverviewDto } from '../../../Models/PatientOverview';

@Component({
  selector: 'app-patient-overview',
  standalone: true,
  imports: [CommonModule, WellnessPlanInfo],
  templateUrl: './patient-overview.html',
  styleUrl: './patient-overview.css',
})
export class PatientOverview implements OnInit {
  route: ActivatedRoute = inject(ActivatedRoute);
  doctorService = inject(DoctorService);
  data:PatientOverviewDto = {} as PatientOverviewDto;
  
  selectedPatient = '';
  noPlanFound = false;
  progressBarWidth = 'width:0%';
  dayNumber = 0;
  adherenceText = -1;
  msg = ''; 

  currentPatientWellnessPlan: WellnessPlan = {} as WellnessPlan;
  patientTaskStatuses: string[][] = [];

  private currentPlanTracker: string[][] | undefined = [];


  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.selectedPatient = params['patient'];
      if (!this.selectedPatient) {
        this.msg = 'No patient selected. Please navigate from the dashboard.';
        return;
      }
      this.getPatientOverview(this.selectedPatient);
    });
  }

  getPatientOverview(patientId: string) {
    this.msg = 'Loading patient data...';

    this.doctorService
      .getPatientOverviewData(parseInt(patientId)) 
      .subscribe({
        next: (response: ApiResponse<PatientOverviewDto>) => {
          
          if (response.status && response.data) {
             this.data = response.data; 

            this.adherenceText = this.data.adherencePercent;
            this.dayNumber = this.data.numberOfDaysCompleted;
            this.data.assignedPlan.tasks = this.transformStatuses(this.data.assignedPlan.tasks);
            this.currentPatientWellnessPlan = this.data.assignedPlan;
            
            
            this.progressBarWidth = `width:${
              (this.dayNumber / this.data.totalNumberOfDays) * 100
            }%;`;

            if (this.adherenceText === -1) {
              this.msg = 'No tasks have been recorded for this patient yet.';
            } else if (this.adherenceText === -2) {
              this.msg = 'The assigned wellness plan has already expired.';
              this.noPlanFound = true;
            } else {
              this.msg = response.message || 'Patient data loaded successfully.';
            }
            
            if (this.data.trackerArray) {
              this.patientTaskStatuses = this.transformStatuses(this.data.trackerArray )         
            }
          } else {
            this.noPlanFound = true;
            this.msg = response.message || 'Failed to load patient data.';
          }
        }
      });
  }

 transformStatuses(apiStatuses: string[][]): string[][] {
    return apiStatuses.map((dayWithLabel) => {
      return dayWithLabel.slice(1);
    });
  }
}

