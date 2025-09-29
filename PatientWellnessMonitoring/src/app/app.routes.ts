import { Routes } from '@angular/router';
import { authGuard } from './Guards/auth-guard';
import { PatientGuard } from './Guards/patient-guard';
import { DoctorGuard } from './Guards/doctor-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full',
  },

  {
    path: 'auth',
    canActivate: [authGuard],
    // Use loadChildren instead of component to load the feature module's routes
    loadChildren: () => import('../app/Components/auth/auth.routes').then(m => m.AUTH_ROUTES),
  },

  {
    path: 'doctor',
    canActivate: [DoctorGuard],
    // Use loadChildren to load the doctor module's routes
    loadChildren: () => import('../app/Components/doctor/doctor.routes').then(m => m.DOCTOR_ROUTES),
  },

  {
    path: 'patient',
    canActivate: [PatientGuard],
    // Use loadChildren to load the patient module's routes
    loadChildren: () => import('../app/Components/patient/patient.routes').then(m => m.PATIENT_ROUTES),
  },

  {
    path: '**',
    redirectTo: 'auth/login',
    pathMatch: 'full',
  },
];