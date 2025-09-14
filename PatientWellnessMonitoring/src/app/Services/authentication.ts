import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Doctor } from '../Models/Doctor';

@Injectable({ providedIn: 'root' })
export class Authentication {
  private doctorApiUrl = 'http://localhost:3000/doctors';
  private patientApiUrl = 'http://localhost:3000/patients';

  constructor(private http: HttpClient) {}

  getDoctors(): Observable<Doctor[]> {
    return this.http.get<Doctor[]>(this.doctorApiUrl);
  }

  addDoctor(doctor: any): Observable<Doctor> {
    return this.http.put<Doctor>(this.doctorApiUrl, doctor);
  }

  getPatients(): Observable<any> {
    return this.http.get(this.patientApiUrl);
  }

  addPatient(patient: any): Observable<any> {
    return this.http.post(this.patientApiUrl, patient);
  }
}
