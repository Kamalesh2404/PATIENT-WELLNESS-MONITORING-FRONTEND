import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, of } from 'rxjs';
import { Doctor } from '../Models/Doctor';
import { ApiResponse } from '../Models/ApiResponse';
import { Patient } from '../Models/Patient';
import { Request } from '../Models/Request';
import { Category } from '../Models/Category';

@Injectable({
  providedIn: 'root',
})
export class DoctorService {
  http = inject(HttpClient);
  private api = 'http://localhost:3000';

  getDoctorById(id: string): Observable<Doctor> {
    return this.http.get<Doctor>(`${this.api}/doctors/${id}`);
  }
  updateDoctor(id: number, doctordata: Doctor): Observable<Doctor> {
    return this.http.patch<Doctor>(`${this.api}/doctors/${id}`, doctordata);
  }
  getAllDoctors(): Observable<Doctor[]> {
    return this.http.get<Doctor[]>(this.api);
  }

  getAssignedPatients(doctorId: number): Observable<ApiResponse<Patient[]>> {
    return this.http
      .get<ApiResponse<Patient[]>>(
        `http://localhost:8081/api/v1/doctor/my-patients/${doctorId}`
      )
      .pipe(
        catchError((err: HttpErrorResponse) =>
          of({
            status: false,
            message: err.error?.message || 'Failed to fetch assigned patients.',
            data: null,
          })
        )
      );
  }

  acceptRequest(requestId: number, doctorId: number ): Observable<ApiResponse<Request>> {
    console.log("Accept request called with", requestId, doctorId);
    
    return this.http
      .patch<ApiResponse<Request>>(`http://localhost:8081/api/v1/doctor/acceptRequest`, {requestId, doctorId})
      .pipe(
        catchError((err: HttpErrorResponse) =>
          of({
            status: false,
            message: err.error?.message || 'Failed to fetch assigned patients.',
            data: null,
          })
        )
      );
  }

  getNewRequests(department: Category): Observable<ApiResponse<Request[]>> {
    return this.http
      .get<ApiResponse<Request[]>>(`http://localhost:8081/api/v1/doctor/requests/${department}`)
      .pipe(
        catchError((err: HttpErrorResponse) =>
          of({
            status: false,
            message: err.error?.message || 'Failed to fetch requests.',
            data: null,
          })
        )
      );
  }
}
