import { Routes } from '@angular/router';
import { AssignPlan } from '../doctor/assign-plan/assign-plan';
import { DashboardDoctor } from '../doctor/dashboard-doctor/dashboard-doctor';
import { DoctorProfileEdit } from '../doctor/doctor-profile-edit/doctor-profile-edit';
import { PatientDetails } from '../doctor/patient-details/patient-details';
import { PatientOverview } from '../doctor/patient-overview/patient-overview';
import { Notification } from '../shared/notification/notification';
import { Doctor } from '../doctor/doctor';

export const DOCTOR_ROUTES: Routes = [
  {
    path: '',
    component: Doctor, 
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'assign/:patientId/:doctorId',
        component: AssignPlan,
      },
      {
        path: 'dashboard',
        component: DashboardDoctor,
      },
      {
        path: 'edit',
        component: DoctorProfileEdit,
      },
      {
        path: 'patient-overview',
        component: PatientOverview,
      },
      {
        path: 'patientinfo/:id',
        component: PatientDetails,
      },
      {
        path: 'notifications',
        component: Notification,
      },
    ],
  },
];