import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { WellnessPlan } from '../Models/WellnessPlan';
import { NotificationModel } from '../Models/NotificationModel';

@Injectable({
  providedIn: 'root',
})
export class GeneralService {
  http = inject(HttpClient);
  private api = 'http://localhost:3000';

  getWellnessPlanById(id: string): Observable<WellnessPlan> {
    return this.http.get<WellnessPlan>(`${this.api}/wellnessPlans/${id}`);
  }

  addTracker(newTracker: any): Observable<any> {
    return this.http.post(`${this.api}/tracker`, newTracker);
  }

  addProgress(newProgress: any): Observable<any> {
    return this.http.post(`${this.api}/progress`, newProgress);
  }

  addWellnessPlan(newPlan: any): Observable<any> {
    return this.http.post(`${this.api}/wellnessPlans`, newPlan);
  }

  getWellnessPlan(): Observable<any> {
    return this.http.get(`${this.api}/wellnessPlans/`);
  }

  getTracker(id: string): Observable<any> {
    return this.http.get(`${this.api}/tracker/${id}`);
  }

  updateTracker(trackerId: string, updatedTrack: string[][]): Observable<any> {
    console.log(updatedTrack);
    
    return this.http.patch(`${this.api}/tracker/${trackerId}`, {
      track: updatedTrack,
    });
  }
  getNotificationByPatientId(id: string): Observable<NotificationModel[]> {
    return this.http.get<NotificationModel[]>(`http://localhost:3000/notifications?patientId=${id}`);
  }
  getNotificationByDoctorId(id: string): Observable<NotificationModel[]> {
    return this.http.get<NotificationModel[]>(
      `http://localhost:3000/notifications?doctorId=${id}`
    );
  }
  setNotification(patientId: string, doctorId: string, text: string) {
    const payLoad: NotificationModel = {
      patientId: patientId,
      doctorId: doctorId,
      description: text,
      isSeen: false,
    };
    console.log("request sent");
    
    this.http.post<NotificationModel>(`http://localhost:3000/notifications`, payLoad).subscribe();
  }
}
