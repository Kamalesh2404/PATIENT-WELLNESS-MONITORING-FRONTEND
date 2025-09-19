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
import { Authentication } from '../../../Services/authentication';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { SignUpDoctorModel } from '../../../Models/SignUpDoctorModel';
import { SignUpPatientModel } from '../../../Models/SignUpPatientModel';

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

  doctorSignUpForm = new FormGroup(
    {
      fname: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-z]+$/)]),
      lname: new FormControl('', [Validators.pattern(/^[A-Za-z]+$/)]),
      totalExperience: new FormControl(0, [Validators.required, Validators.min(0)]),
      mobile: new FormControl('', [Validators.required, Validators.pattern(/^\d{10}$/)]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)]),
      cpassword: new FormControl('', [Validators.required]),
    },
    { validators: this.matchPasswords }
  );

  patientSignUpForm = new FormGroup(
    {
      fname: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-z]+$/)]),
      lname: new FormControl('', [Validators.pattern(/^[A-Za-z]+$/)]),
      age: new FormControl(0, [Validators.required, Validators.min(0)]),
      mobile: new FormControl('', [Validators.required, Validators.pattern(/^\d{10}$/)]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)]),
      cpassword: new FormControl('', [Validators.required]),
      medicalHistory: new FormControl(''),
    },
    { validators: this.matchPasswords }
  );

  matchPasswords(form: AbstractControl): ValidationErrors | null {
    const password = form.get('password')?.value;
    const cpassword = form.get('cpassword')?.value;
    if (password && cpassword && password !== cpassword) return { passwordsMismatch: true };
    return null;
  }

  msg = '';

  onDoctorSubmit() {
    if (!this.doctorSignUpForm.valid) return;
    const newDoctor = this.doctorSignUpForm.value;

    delete newDoctor.cpassword;
    this.userService.getDoctors().subscribe((users) => {
      const exists = users.some((user: SignUpDoctorModel) => user.mobile === newDoctor.mobile);

      if (exists) {
        this.msg = 'Doctor already exists!';
      } else {
        let signupRequest = {
          ...this.doctorSignUpForm.value,
          patientIds: [],
        } as SignUpDoctorModel;
        this.userService.addDoctor(signupRequest).subscribe(() => {
          this.msg = 'Doctor registered successfully!';
          // delete newDoctor.password;
          

          this.doctorSignUpForm.reset();
        });
      }
    });
  }

  onPatientSubmit() {
    console.log(this.patientSignUpForm.value);

    if (!this.patientSignUpForm.valid) return;
    const newPatient = this.patientSignUpForm.value;
    delete newPatient.cpassword;
    this.userService.getPatients().subscribe((users) => {
      const exists = users.some((user: SignUpPatientModel) => user.mobile === newPatient.mobile);

      if (exists) {
        this.msg = 'Patient already exists!';
      } else {
        let signupRequest = {
          ...this.patientSignUpForm.value,
          doctor: '0',
        } as SignUpPatientModel;
        this.userService.addPatient(signupRequest).subscribe({
          next: () => {
            this.msg = 'Patient registered successfully!';
            // delete newPatient.password;

            this.patientSignUpForm.reset();
          },
        });
      }
    });
  }

  toLogInPage() {
    this.router.navigate(['auth/login']);
  }
}
