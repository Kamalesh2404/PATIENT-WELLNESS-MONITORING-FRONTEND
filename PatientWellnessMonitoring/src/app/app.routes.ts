import { Routes } from '@angular/router';
import { Login } from './Components/auth/login/login';
import { Signup } from './Components/auth/signup/signup';

import { AssignPlan } from './Components/doctor/assign-plan/assign-plan';
import { DashboardDoctor } from './Components/doctor/dashboard-doctor/dashboard-doctor';
import { DoctorProfileEdit } from './Components/doctor/doctor-profile-edit/doctor-profile-edit';
import { PatientDetails } from './Components/doctor/patient-details/patient-details';
import { PatientTasks } from './Components/patient/patient-tasks/patient-tasks';
import { PatientProfileEditComponent } from './Components/patient/patient-profile-edit/patient-profile-edit';
import { PatientOverview } from './Components/doctor/patient-overview/patient-overview';
import { Notification } from './Components/shared/notification/notification';
import { authGuard } from './Guards/auth-guard';
import { PatientGuard } from './Guards/patient-guard';
import { DoctorGuard } from './Guards/doctor-guard';

export const routes: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    component: Login,
  },
  {
    path: 'login',
    canActivate: [authGuard],
    component: Login,
  },
  {
    path: 'signup',
    canActivate: [authGuard],
    component: Signup,
  },
  {
    path: 'doctor',
    canActivate: [DoctorGuard],
    component: DashboardDoctor,
    children: [
      {
        path: 'assign/:patientId/:doctorId',
        component: AssignPlan,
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
  {
    path: 'patient',
    canActivate: [PatientGuard],
    component: PatientTasks,
    children: [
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
