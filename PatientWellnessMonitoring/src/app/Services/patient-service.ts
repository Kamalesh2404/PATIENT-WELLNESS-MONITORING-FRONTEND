import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, of } from 'rxjs';
import { ApiResponse } from '../Models/ApiResponse';
import { Request } from '../Models/Request';
import { PatientDashboard } from '../Models/PatientDashboard';
import { CreateRequest } from '../Models/CreateRequest';
import { TaskStatus } from '../Models/TaskStatus';
import { Patient } from '../Models/Patient';

@Injectable({
  providedIn: 'root',
})
export class PatientService {
  http = inject(HttpClient);
  private baseUrl = 'http://localhost:8081/api/v1/patient';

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
  updateProfile(
    patientId: number,
    mobile: number,
    medicalHistory: string
  ): Observable<ApiResponse<Patient>> {
    return this.http
      .patch<ApiResponse<Patient>>(`${this.baseUrl}/profile/edit`, {
        id: patientId,
        mobile,
        medicalHistory,
      })
      .pipe(catchError(this.handleError<ApiResponse<Patient>>()));
  }

  getUnacceptedRequestByPatientId(id: number): Observable<ApiResponse<Request>> {
    return this.http
      .get<ApiResponse<Request>>(`${this.baseUrl}/getUnacceptedRequests/${id}`)
      .pipe(catchError(this.handleError<ApiResponse<Request>>()));
  }

  getPatientDashboardData(id: number): Observable<ApiResponse<PatientDashboard>> {
    return this.http
      .get<ApiResponse<PatientDashboard>>(`${this.baseUrl}/${id}/dashboard`)
      .pipe(catchError(this.handleError<ApiResponse<PatientDashboard>>()));
  }

  requestNewPlan(request: CreateRequest): Observable<ApiResponse<Request>> {
    return this.http
      .post<ApiResponse<Request>>(`${this.baseUrl}/request-plan`, request)
      .pipe(catchError(this.handleError<ApiResponse<Request>>()));
  }

  updateTaskStatus(id: number, status: TaskStatus): Observable<ApiResponse<string>> {
    return this.http
      .patch<ApiResponse<string>>(`http://localhost:8081/api/v1/task/update-status/${id}`, {
        taskStatus: status,
      })
      .pipe(catchError(this.handleError<ApiResponse<string>>()));
  }
}
