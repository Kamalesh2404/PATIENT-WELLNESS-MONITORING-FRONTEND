import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Patient } from '../Models/Patient';
import { Progres } from '../Models/Progress';



@Injectable({
  providedIn: 'root'
})
export class PatientService {
  http = inject(HttpClient);
  private api = 'http://localhost:3000';

  getPatientById(id: string): Observable<Patient> {
    return this.http.get<Patient>(`${this.api}/patients/${id}`);
  }
  
  getPatient(): Observable<Patient[]> {
    return this.http.get<Patient[]>(`${this.api}/patients/`);
  }

  getProgressByPatientId(id: string): Observable<Progres[]> {
    return this.http.get<Progres[]>(`${this.api}/progress/?patientId=${id}`);
  }

  updatePatient(patientToUpdate: Patient): Observable<Patient> {
    return this.http.patch<Patient>(`${this.api}/patients/${patientToUpdate.id}`, patientToUpdate);
  }

  getAssignedPatients(doctorId:string): Observable<Patient[]> {
    return this.http.get<Patient[]>(`${this.api}/patients/?doctor=${doctorId}`);
  }
  
}
