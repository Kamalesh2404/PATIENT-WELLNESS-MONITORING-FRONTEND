import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { Authentication } from '../../../Services/authentication';
import { LoginRequest } from '../../../Models/LoginRequest';
import { ApiResponse } from '../../../Models/ApiResponse';

import { DoctorLoginResponse } from '../../../Models/DoctorLoginResponse';
import { PatientLoginResponse } from '../../../Models/PatientLoginResponse';

@Component({
  selector: 'app-login',
  imports: [FormsModule, ReactiveFormsModule, CommonModule, HttpClientModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  selectedForm = 'Form1';
  msg = '';

  constructor(private router: Router, private authService: Authentication) {}

  goToSignUp() {
    this.router.navigate(['auth/signup']);
  }

  loginForm = new FormGroup({
    mobile: new FormControl('', [Validators.required, Validators.pattern(/^\d{10}$/)]),
    password: new FormControl('', [Validators.required]),
  });

  onSubmit() {
    if (!this.loginForm.valid) {
      this.msg = 'Please enter a valid 10-digit mobile number and password.';
      return;
    }

    const { mobile, password } = this.loginForm.value;
    this.msg = 'Logging in...';

    const role = this.selectedForm === 'Form1' ? 'doctor' : 'patient';
    const redirectPath = role;
    const localStorageKey = this.selectedForm === 'Form1' ? 'currentDoctor' : 'currentPatient';
    const mobileNumber = parseInt(mobile!);

    const loginRequest: LoginRequest = {
      mobile: mobileNumber,
      password: password!,
    };

    if (this.selectedForm === 'Form1') {
      this.authService
        .loginDoctor(loginRequest)
        .subscribe((response: ApiResponse<DoctorLoginResponse>) => {
          this.msg = response.message;
          console.log(this.msg , "here");
          
          if (response.status && response.data) {
            const user = {
              id:response.data.doctorId,
                fname:response.data.fname,
                lname:response.data.lname,
                mobile:response.data.mobile,
                department:response.data.department,
                totalExperience:response.data.totalExperience
            };
            localStorage.setItem(localStorageKey, JSON.stringify(user));
            let jwt=response.data.token;
            this.authService.setToken(jwt);
            setTimeout(() => {
              this.router.navigate([redirectPath]);
            }, 500);
          }
        });
    } else {
      this.authService
        .loginPatient(loginRequest)
        .subscribe((response: ApiResponse<PatientLoginResponse>) => {
          this.msg = response.message;
          if (response.status && response.data) {
            const user = {
              id:response.data.patientId,
                fname:response.data.fname,
                lname:response.data.lname,
                mobile:response.data.mobile,
                medicalHistory:response.data.medicalHistory,
                age:response.data.age
            };
            localStorage.setItem(localStorageKey, JSON.stringify(user));
            let jwt=response.data.token;
            this.authService.setToken(jwt);
            setTimeout(() => {
              this.router.navigate([redirectPath]);
            }, 500);
          }
        });
    }
  }
}
