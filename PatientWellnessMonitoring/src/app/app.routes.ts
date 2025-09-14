import { Routes } from '@angular/router';
import { Login } from './Components/login/login';
import { Signup } from './Components/signup/signup';
import { PatientDetails } from './Components/patient-details/patient-details';
import { AssignPlan } from './Components/assign-plan/assign-plan';

export const routes: Routes = [
    {
        path: 'login',
        component: Login
    },
    {
        path: 'signup',
        component: Signup,
    },{
        path: 'patientinfo/:id',
        component:PatientDetails
    },
    {
        path:'doctor/:patientId/:doctorId',
        component: AssignPlan
    },
];

