import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
// import { Doctor } from '../Models/Doctor';
// import { Patient } from '../Models/Patient';
import { SignUpDoctorModel } from '../Models/SignUpDoctorModel';
import { SignUpPatientModel } from '../Models/SignUpPatientModel';

@Injectable({ providedIn: 'root' })
export class Authentication {
  private doctorApiUrl = 'http://localhost:3000/doctors';
  private patientApiUrl = 'http://localhost:3000/patients';

  constructor(private http: HttpClient) {}

  getDoctors(): Observable<SignUpDoctorModel[]> {
    return this.http.get<SignUpDoctorModel[]>(this.doctorApiUrl);
  }

  addDoctor(doctor: SignUpDoctorModel): Observable<SignUpDoctorModel> {
    return this.http.put<SignUpDoctorModel>(this.doctorApiUrl, doctor);
  }

  getPatients(): Observable<SignUpPatientModel[]> {
    return this.http.get<SignUpPatientModel[]>(this.patientApiUrl);
  }

  addPatient(patient: SignUpPatientModel): Observable<SignUpPatientModel> {
    return this.http.put<SignUpPatientModel>(this.patientApiUrl, patient);
  }
}
