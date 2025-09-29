import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SignUpDoctorModel } from '../Models/SignUpDoctorModel';
import { SignUpPatientModel } from '../Models/SignUpPatientModel';

@Injectable({ providedIn: 'root' })
export class Authentication {
  private doctorApiUrl = 'http://localhost:3000/doctors';
  private patientApiUrl = 'http://localhost:3000/patients';
  private http: HttpClient = inject(HttpClient);

  getDoctors(): Observable<SignUpDoctorModel[]> {
    return this.http.get<SignUpDoctorModel[]>(this.doctorApiUrl);
  }

  addDoctor(doctor: SignUpDoctorModel): Observable<SignUpDoctorModel> {
    return this.http.post<SignUpDoctorModel>(this.doctorApiUrl, doctor);
  }

  getDoctorByMobile(mobile: string): Observable<SignUpDoctorModel[]>{
    return this.http.get<SignUpDoctorModel[]>(`http://localhost:3000/doctors?mobile=${mobile}`);
  }

  getPatients(): Observable<SignUpPatientModel[]> {
    return this.http.get<SignUpPatientModel[]>(this.patientApiUrl);
  }

  addPatient(patient: SignUpPatientModel): Observable<SignUpPatientModel> {
    return this.http.post<SignUpPatientModel>(this.patientApiUrl, patient);
  }

  getPatientByMobile(mobile: string): Observable<SignUpPatientModel[]>{
    return this.http.get<SignUpPatientModel[]>(`http://localhost:3000/patients?mobile=${mobile}`);
  }

}
