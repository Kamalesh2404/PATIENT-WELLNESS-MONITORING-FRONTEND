import { Routes } from '@angular/router';
import { Login } from './Components/login/login';
import { Signup } from './Components/signup/signup';

import { AssignPlan } from './Components/assign-plan/assign-plan';
import { DashboardDoctor } from './Components/dashboard-doctor/dashboard-doctor';
import { DoctorProfileEdit } from './Components/doctor-profile-edit/doctor-profile-edit';
import { PatientDetails } from './Components/patient-details/patient-details';
import { PatientTasks } from './Components/patient-tasks/patient-tasks';
import { PatientProfileEditComponent } from './Components/patient-profile-edit/patient-profile-edit';
import { PatientOverview } from './Components/patient-overview/patient-overview';
import { Notification } from './Components/notification/notification';
import { authGuard } from './Guards/auth-guard';
import { PatientGuard } from './Guards/patient-guard';
import { DoctorGuard } from './Guards/doctor-guard';

export const routes: Routes = [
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
    path: 'patientinfo/:id',
    canActivate: [PatientGuard],
    component: PatientDetails,
  },
  {
    path: 'doctor/:patientId/:doctorId',
    canActivate: [DoctorGuard],
    component: AssignPlan,
  },
  {
    path: 'doctor',
    canActivate: [DoctorGuard],
    component: DashboardDoctor,
  },
  {
    path: 'doctor-edit',
    canActivate: [DoctorGuard],
    component: DoctorProfileEdit,
  },
  {
    path: 'patient',
    canActivate: [PatientGuard],
    component: PatientTasks,
  },
  {
    path: 'patient-edit',
    canActivate: [PatientGuard],
    component: PatientProfileEditComponent,
  },
  {
    path: 'doctor/patient-overview',
    canActivate: [DoctorGuard],
    component: PatientOverview,
  },
  {
    path: 'notification/:role',
    canActivate: [authGuard],
    component: Notification,
  },
];
