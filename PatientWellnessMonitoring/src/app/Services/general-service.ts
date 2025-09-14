import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeneralService {

  http = inject(HttpClient);
  private api = 'http://localhost:3000';

  getWellnessPlanById(id: string): Observable<any> {
    return this.http.get(`${this.api}/wellnessPlans/${id}`);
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
  getnotification(id:string){
    return this.http.get<Notification[]>(`${this.api}?patientId=${id}`);
  }
}
