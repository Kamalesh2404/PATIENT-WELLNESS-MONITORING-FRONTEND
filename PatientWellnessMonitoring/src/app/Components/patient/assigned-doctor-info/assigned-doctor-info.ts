import { Component, inject, Input, OnInit } from '@angular/core';
import { DoctorService } from '../../../Services/doctor-service';
import { Patient } from '../../../Models/Patient';
import { PatientTasks } from '../patient-tasks/patient-tasks';
import { Doctor } from '../../../Models/Doctor';

@Component({
  selector: 'app-assigned-doctor-info',
  imports: [],
  templateUrl: './assigned-doctor-info.html',
  styleUrl: './assigned-doctor-info.css',
})
export class AssignedDoctorInfo implements OnInit {
  @Input('patient') patientDetails: any = {};
  doctorDetails: Doctor = {} as Doctor;
  doctorService: DoctorService = inject(DoctorService);

  closeInfo(){
    
  }
  ngOnInit() {
    this.doctorService.getDoctorById(this.patientDetails!.doctor).subscribe({
      next: (result) => (this.doctorDetails = result),
    });
  }
}
