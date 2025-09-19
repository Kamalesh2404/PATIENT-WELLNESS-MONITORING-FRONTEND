import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Doctor } from '../../../Models/Doctor';
import { SignUpPatientModel } from '../../../Models/SignUpPatientModel';
import { SignUpDoctorModel } from '../../../Models/SignUpDoctorModel';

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
    const { mobile, password } = this.doctorLoginForm.value;

    this.http.get<SignUpDoctorModel[]>('http://localhost:3000/doctors').subscribe((users) => {
      const user = users.find((u) => u.mobile === mobile && u.password === password);

      if (user) {
        this.msg = 'Login successful!';
        const {password, ...userWithoutPassword} = user;
        localStorage.setItem('currentDoctor', JSON.stringify(userWithoutPassword));
        setTimeout(() => {
          this.router.navigate(['doctor']);
        }, 500);
      } else {
        this.msg = 'Invalid phone number or password!';
      }
    });
  }

  onPatientSubmit() {
    const { mobile, password } = this.patientLoginForm.value;

    this.http.get<SignUpPatientModel[]>('http://localhost:3000/patients').subscribe((users) => {
      const user = users.find((u) => u.mobile === mobile && u.password === password);

      if (user) {
        this.msg = 'Login successful!';
        const {password, ...userWithoutPassword} = user;
        localStorage.setItem('currentPatient', JSON.stringify(userWithoutPassword));
        setTimeout(() => {
          this.router.navigate(['patient']);
        }, 500);
      } else {
        this.msg = 'Invalid phone number or password!';
      }
    });
  }
}
