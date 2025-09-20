import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { WellnessPlan } from '../Models/WellnessPlan';
import { NotificationModel } from '../Models/NotificationModel';
import { Tracker } from '../Models/Tracker';
import { Progres } from '../Models/Progress';

@Injectable({
  providedIn: 'root',
})
export class GeneralService {
  http = inject(HttpClient);
  private api = 'http://localhost:3000';

  getWellnessPlanById(id: string): Observable<WellnessPlan> {
    return this.http.get<WellnessPlan>(`${this.api}/wellnessPlans/${id}`);
  }

  addTracker(newTracker: Tracker): Observable<Tracker> {
    return this.http.post<Tracker>(`${this.api}/tracker`, newTracker);
  }

  addProgress(newProgress: Progres): Observable<Progres> {
    return this.http.post<Progres>(`${this.api}/progress`, newProgress);
  }

  addWellnessPlan(newPlan: WellnessPlan): Observable<WellnessPlan> {
    return this.http.post<WellnessPlan>(`${this.api}/wellnessPlans`, newPlan);
  }

  getWellnessPlan(): Observable<WellnessPlan[]> {
    return this.http.get<WellnessPlan[]>(`${this.api}/wellnessPlans/`);
  }

  getTracker(id: string): Observable<Tracker> {
    return this.http.get<Tracker>(`${this.api}/tracker/${id}`);
  }

  updateTracker(trackerId: string, updatedTrack: string[][]): Observable<Tracker> {
    console.log(updatedTrack);

    return this.http.patch<Tracker>(`${this.api}/tracker/${trackerId}`, {
      track: updatedTrack,
    });
  }
  getNotificationByPatientId(id: string): Observable<NotificationModel[]> {
    return this.http.get<NotificationModel[]>(
      `http://localhost:3000/notifications?patientId=${id}`
    );
  }
  getNotificationByDoctorId(id: string): Observable<NotificationModel[]> {
    return this.http.get<NotificationModel[]>(`http://localhost:3000/notifications?doctorId=${id}`);
  }
  setNotification(
    patientId: string,
    doctorId: string,
    text: string
  ): Observable<NotificationModel> {
    const payLoad: NotificationModel = {
      patientId: patientId,
      doctorId: doctorId,
      description: text,
      isSeen: false,
    };
    return this.http.post<NotificationModel>(`http://localhost:3000/notifications`, payLoad);
  }
  markNotificationAsSeen(id: string): Observable<NotificationModel> {
    console.log(id);
    
    return this.http.patch<NotificationModel>(`http://localhost:3000/notifications/${id}`, {
      isSeen: true,
    });
  }
}
