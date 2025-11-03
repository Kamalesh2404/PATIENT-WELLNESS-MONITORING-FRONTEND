import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, of } from 'rxjs';
import { WellnessPlan } from '../Models/WellnessPlan';
import { NotificationModel } from '../Models/NotificationModel';
import { Tracker } from '../Models/Tracker';
import { Progres } from '../Models/Progress';
import { Authentication } from './authentication';
import { ApiResponse } from '../Models/ApiResponse';

@Injectable({
  providedIn: 'root',
})
export class GeneralService {
  http = inject(HttpClient);
  authenticationService = inject(Authentication);
    
  private apiBaseUrl = 'http://localhost:8081/api/v1';
  private mockApiUrl = 'http://localhost:3000';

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

  getWellnessPlanById(id: string): Observable<WellnessPlan> {
    return this.http.get<WellnessPlan>(`${this.mockApiUrl}/wellnessPlans/${id}`);
  }

  addTracker(newTracker: Tracker): Observable<Tracker> {
    return this.http.post<Tracker>(`${this.mockApiUrl}/tracker`, newTracker);
  }

  addProgress(newProgress: Progres): Observable<Progres> {
    return this.http.post<Progres>(`${this.mockApiUrl}/progress`, newProgress);
  }

  addWellnessPlan(newPlan: WellnessPlan): Observable<WellnessPlan> {
    return this.http.post<WellnessPlan>(`${this.mockApiUrl}/wellnessPlans`, newPlan);
  }

  getWellnessPlan(): Observable<WellnessPlan[]> {
    return this.http.get<WellnessPlan[]>(`${this.mockApiUrl}/wellnessPlans/`);
  }

  getTracker(id: string): Observable<Tracker> {
    return this.http.get<Tracker>(`${this.mockApiUrl}/tracker/${id}`);
  }

  updateTracker(trackerId: string, updatedTrack: string[][]): Observable<Tracker> {
    console.log(updatedTrack);

    return this.http.patch<Tracker>(`${this.mockApiUrl}/tracker/${trackerId}`, {
      track: updatedTrack,
    });
  }

  markNotificationAsSeen(id: string): Observable<NotificationModel> {
    console.log(id);

    return this.http.patch<NotificationModel>(`${this.mockApiUrl}/notifications/${id}`, {
      isSeen: true,
    });
  }
}