import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Doctor } from '../Models/Doctor';

@Injectable({
  providedIn: 'root'
})
export class DoctorService {

  http = inject(HttpClient);
  private api = 'http://localhost:3000';



  getDoctorById(id: string): Observable<Doctor> {
    return this.http.get<Doctor>(`${this.api}/doctors/${id}`);
  }
  updateDoctor(id:string,doctordata:Doctor):Observable<Doctor> {
    return this.http.patch<Doctor>(`${this.api}/doctors/${id}`, doctordata);
  }
  getAllDoctors():Observable<Doctor[]> {
    return this.http.get<Doctor[]>(this.api);

  }

  
}
