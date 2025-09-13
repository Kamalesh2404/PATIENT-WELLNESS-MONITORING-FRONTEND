import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  http = inject(HttpClient);
  private api = 'http://localhost:3000';

  getPatientById(id: string): Observable<any> {
    return this.http.get<any>(`${this.api}/patients/${id}`);
  }
  
  getPatient(): Observable<any> {
    return this.http.get(`${this.api}/patients/`);
  }

  getProgressByPatientId(id: string): Observable<any> {
    return this.http.get(`${this.api}/progress/?patientId=${id}`);
  }

  updatePatient(patientToUpdate: any): Observable<any> {
    return this.http.patch(`${this.api}/patients/${patientToUpdate.id}`, patientToUpdate);
  }
  
}
