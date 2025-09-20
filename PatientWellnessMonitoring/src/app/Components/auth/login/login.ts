import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient, HttpClientModule, HttpErrorResponse } from '@angular/common/http';
import { SignUpPatientModel } from '../../../Models/SignUpPatientModel';
import { SignUpDoctorModel } from '../../../Models/SignUpDoctorModel';
import { catchError, throwError } from 'rxjs';


@Component({
  selector: 'app-login',
  imports: [FormsModule, ReactiveFormsModule, CommonModule, HttpClientModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  selectedForm = 'Form1';
  msg = '';

  constructor(private http: HttpClient, private router: Router) {}

  goToSignUp() {
    this.router.navigate(['auth/signup']);
  }

  doctorLoginForm = new FormGroup({
    mobile: new FormControl('', [Validators.required, Validators.pattern(/^\d{10}$/)]),
    password: new FormControl('', [Validators.required]),
  });

  patientLoginForm = new FormGroup({
    mobile: new FormControl('', [Validators.required, Validators.pattern(/^\d{10}$/)]),
    password: new FormControl('', [Validators.required]),
  });

  onDoctorSubmit() {
    if (!this.doctorLoginForm.valid) {
      this.msg = 'Please enter a valid mobile number and password.';
      return;
    }

    const { mobile, password } = this.doctorLoginForm.value;

    this.msg = '';

    this.http
      .get<SignUpDoctorModel[]>(`http://localhost:3000/doctors?mobile=${mobile}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          this.msg = 'Failed to connect to the server. Please try again later.';
          console.error('HTTP Error:', error);
          return throwError(() => new Error('Server connection failed.'));
        })
      )
      .subscribe((users) => {
        const user = users.find((u) => u.mobile === mobile && u.password === password);

        if (user) {
          this.msg = 'Login successful!';
          delete user.password;
          localStorage.setItem('currentDoctor', JSON.stringify(user));
          setTimeout(() => {
            this.router.navigate(['doctor']);
          }, 500);
        } else {
          this.msg = 'Invalid mobile number or password.';
        }
      });
  }

  onPatientSubmit() {
    if (!this.patientLoginForm.valid) {
      this.msg = 'Please enter a valid mobile number and password.';
      return;
    }

    const { mobile, password } = this.patientLoginForm.value;

    this.msg = '';

    this.http
      .get<SignUpPatientModel[]>(`http://localhost:3000/patients?mobile=${mobile}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          this.msg = 'Failed to connect to the server. Please try again later.';
          console.error('HTTP Error:', error);
          return throwError(() => new Error('Server connection failed.'));
        })
      )
      .subscribe((users) => {
        const user = users.find((u) => u.mobile === mobile && u.password === password);

        if (user) {
          this.msg = 'Login successful!';
          delete user.password;
          localStorage.setItem('currentPatient', JSON.stringify(user));
          setTimeout(() => {
            this.router.navigate(['patient']);
          }, 500);
        } else {
          this.msg = 'Invalid mobile number or password.';
        }
      });
  }
}
