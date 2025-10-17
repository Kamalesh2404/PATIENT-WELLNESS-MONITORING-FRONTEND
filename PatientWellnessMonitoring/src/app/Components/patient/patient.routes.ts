import { Routes } from '@angular/router';
import { PatientTasks } from '../patient/patient-tasks/patient-tasks';
import { PatientProfileEditComponent } from '../patient/patient-profile-edit/patient-profile-edit';
import { Notification } from '../shared/notification/notification';
import { Patient } from '../patient/patient';

export const PATIENT_ROUTES: Routes = [
  {
    path: '',
    component: Patient, 
    children: [
      {
        path: '',
        component: PatientTasks, 
      },
      {
        path: 'edit',
        component: PatientProfileEditComponent,
      },
      {
        path: 'notifications',
        component: Notification,
      },
    ],
  },
];