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
    component: PatientDetails,
  },
  {
    path: 'doctor/:patientId/:doctorId',
    component: AssignPlan,
  },
  {
    path: 'doctor',
    component: DashboardDoctor,
  },
  {
    path: 'doctor-edit',
    component: DoctorProfileEdit,
  },
  {
    path: 'patient',
    component: PatientTasks,
  },
  {
    path: 'patient-edit',
    component: PatientProfileEditComponent,
  },
  {
    path: 'doctor/patient-overview',
    component: PatientOverview,
  },
  {
    path: 'notification/:role',
    component: Notification,
  },
];
