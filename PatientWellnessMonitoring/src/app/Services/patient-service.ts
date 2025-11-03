import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, of } from 'rxjs';
import { Patient } from '../Models/Patient';
import { Progres } from '../Models/Progress';
import { ApiResponse } from '../Models/ApiResponse';
import { Request } from '../Models/Request';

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


  getUnacceptedRequestByPatientId(id:number):Observable<ApiResponse<Request>>{
    return this.http
                .get<ApiResponse<Request>>(`${this.baseUrl}/getUnacceptedRequests/${id}`)
                .pipe(catchError(this.handleError<ApiResponse<Request>>()));
  };
  getPatientDashboardData(id:number):Observable<ApiResponse<PatientDashboardResponse>>{
    return this.http
                .get<ApiResponse<PatientDashboardResponse>>(`${this.baseUrl}/${id}/dashboard`)
                .pipe(catchError(this.handleError<ApiResponse<PatientDashboardResponse>>()));

}
