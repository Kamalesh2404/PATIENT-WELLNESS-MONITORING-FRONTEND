import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, of } from 'rxjs';
import { Doctor } from '../Models/Doctor';
import { ApiResponse } from '../Models/ApiResponse';
import { Patient } from '../Models/Patient';
import { Request } from '../Models/Request';
import { Category } from '../Models/Category';
import { DoctorDashboardResponse } from '../Models/DoctorDashboardResponse';

@Injectable({
  providedIn: 'root',
})
export class DoctorService {
  http = inject(HttpClient);
  private baseUrl = 'http://localhost:8081/api/v1/doctor';

  private handleError<T>() {
    return (error: HttpErrorResponse): Observable<T> => {
      const errorResponse: any = {
        success: false,
        message: error.error?.message || `API error. Please try again.`,
        data: null,
      };
      return of(errorResponse as T);
    };
  }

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
      .get<ApiResponse<Patient[]>>(`http://localhost:8081/api/v1/doctor/my-patients/${doctorId}`)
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

  acceptRequest(requestId: number, doctorId: number): Observable<ApiResponse<Request>> {
    return this.http
      .patch<ApiResponse<Request>>(`${this.baseUrl}/plan-requests/accept`, { requestId, doctorId })
      .pipe(catchError(this.handleError<ApiResponse<Request>>()));
  }

  getNewRequests(department: Category): Observable<ApiResponse<Request[]>> {
    return this.http
      .get<ApiResponse<Request[]>>(`${this.baseUrl}/plan-requests/${department}`)
      .pipe(catchError(this.handleError<ApiResponse<Request[]>>()));
  }

  getDoctorDashboardData(doctorId: number): Observable<ApiResponse<DoctorDashboardResponse>> {
    return this.http
      .get<ApiResponse<DoctorDashboardResponse>>(`${this.baseUrl}/dashboard/${doctorId}`)
      .pipe(catchError(this.handleError<ApiResponse<DoctorDashboardResponse>>()));
  }
}
