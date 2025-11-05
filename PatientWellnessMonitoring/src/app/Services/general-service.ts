import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, of } from 'rxjs';
import { WellnessPlan } from '../Models/WellnessPlan';
import { NotificationModel } from '../Models/NotificationModel';
import { Authentication } from './authentication';
import { ApiResponse } from '../Models/ApiResponse';

@Injectable({
  providedIn: 'root',
})
export class GeneralService {
  http = inject(HttpClient);
  authenticationService = inject(Authentication);
    
  private apiBaseUrl = 'http://localhost:8081/api/v1/notifications';

  private handleError<T>() {
    return (error: HttpErrorResponse): Observable<T> => {
        console.error('API Error:', error);
        const errorResponse: any = {
            status: false,
            message: error.error?.message || 'A network error occurred. Please try again.',
            data: null,
        };
        return of(errorResponse as T);
    };
  }

getNotificationByDoctorId(doctorId: number): Observable<ApiResponse<NotificationModel[]>> {
    return this.http
        .get<ApiResponse<NotificationModel[]>>(
            `${this.apiBaseUrl}/doctor/${doctorId}`
        )
        .pipe(catchError(this.handleError<ApiResponse<NotificationModel[]>>()));
}

getNotificationByPatientId(patientId: number): Observable<ApiResponse<NotificationModel[]>> {
    return this.http
        .get<ApiResponse<NotificationModel[]>>(
            `${this.apiBaseUrl}/patient/${patientId}`
        )
        .pipe(catchError(this.handleError<ApiResponse<NotificationModel[]>>()));
}
 
  markNotificationAsSeen(id: number, role:string): Observable<NotificationModel> {
    console.log(id);
    console.log(role);
    
    
    return this.http.patch<NotificationModel>(`${this.apiBaseUrl}/${role}/seen/${id}`, {
      isSeen: true,
    });
  }
}