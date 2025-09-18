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
import { Patient } from './Components/patient/patient';
import { Doctor } from './Components/doctor/doctor';
import { Auth } from './Components/auth/auth';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full',
  },

  {
    path: 'auth',
    canActivate: [authGuard],
    component: Auth,
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: Login },
      { path: 'signup', component: Signup },
    ],
  },
  {
    path: 'doctor',
    canActivate: [DoctorGuard],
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
  {
    path: 'patient',
    canActivate: [PatientGuard],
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
  {
    path: '**',
    redirectTo: 'auth/login',
    pathMatch: 'full',
  },
];
