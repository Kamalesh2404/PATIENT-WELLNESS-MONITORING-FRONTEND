import { Routes } from '@angular/router';
import { authGuard } from './Guards/auth-guard';
import { doctorGuard } from './Guards/doctor-guard';
import { patientGuard } from './Guards/patient-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full',
  },

  {
    path: 'auth',
    canActivate: [authGuard],
    loadChildren: () => import('../app/Components/auth/auth.routes').then(m => m.AUTH_ROUTES),
  },

  {
    path: 'doctor',
    canActivate: [doctorGuard],
    loadChildren: () => import('../app/Components/doctor/doctor.routes').then(m => m.DOCTOR_ROUTES),
  },

  {
    path: 'patient',
    canActivate: [patientGuard],
    loadChildren: () => import('../app/Components/patient/patient.routes').then(m => m.PATIENT_ROUTES),
  },

  {
    path: '**',
    redirectTo: 'auth/login',
    pathMatch: 'full',
  },
];