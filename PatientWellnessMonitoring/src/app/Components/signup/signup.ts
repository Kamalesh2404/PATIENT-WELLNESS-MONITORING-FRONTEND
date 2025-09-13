import { Component, inject } from '@angular/core';
import {
  FormsModule,
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
  ValidationErrors,
  AbstractControl,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Authentication } from '../../Services/authentication';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-signup',
  imports: [FormsModule, ReactiveFormsModule, CommonModule, HttpClientModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  selectedForm: string = 'form1';

  userService = inject(Authentication);

  constructor(private router: Router) {}

  doctorSignUpForm = new FormGroup({
    fname: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-z]+$/)]),
    lname: new FormControl('', [Validators.pattern(/^[A-Za-z]+$/)]),
    totalExperience: new FormControl('', [Validators.required, Validators.min(0)]),
    mobile: new FormControl('', [Validators.required, Validators.pattern(/^\d{10}$/)]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    cpassword: new FormControl('', [Validators.required]),
  }, {validators: this.matchPasswords});

  patientSignUpForm = new FormGroup({
    fname: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-z]+$/)]),
    lname: new FormControl('', [Validators.pattern(/^[A-Za-z]+$/)]),
    age: new FormControl('', [Validators.required, Validators.min(0)]),
    mobile: new FormControl('', [Validators.required, Validators.pattern(/^\d{10}$/)]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    cpassword: new FormControl('', [Validators.required]),
    medicalHistory: new FormControl(''),
  }, {validators: this.matchPasswords});

  matchPasswords(form: AbstractControl): ValidationErrors | null{
    const password = form.get('password')?.value;
    const cpassword = form.get('cpassword')?.value;
    if(password && cpassword && password!==cpassword)
      return {passwordsMismatch: true};
    return null; 
  }

  msg = '';

  onDoctorSubmit() {
    const newDoctor = this.doctorSignUpForm.value;
    this.userService.getDoctors().subscribe((users) => {
      const msg = users.some((user: any) => user.mobile === newDoctor.mobile);

      if (msg) {
        this.msg = 'Doctor already exists!';
      } else {
        this.userService.addDoctor(newDoctor).subscribe(() => {
          this.msg = 'Doctor registered successfully!';
          this.doctorSignUpForm.reset();
        });
      }
    });
  }

  onPatientSubmit() {
    const newPatient = this.patientSignUpForm.value;
    this.userService.getPatients().subscribe((users) => {
      const msg = users.some((user: any) => user.mobile === newPatient.mobile);

      if (msg) {
        this.msg = 'Patient already exists!';
      } else {
        this.userService.addPatient(newPatient).subscribe(() => {
          this.msg = 'Patient registered successfully!';
          this.patientSignUpForm.reset();
        });
      }
    });
  }

  toLogInPage() {
    this.router.navigate(['login']);
  }
}
