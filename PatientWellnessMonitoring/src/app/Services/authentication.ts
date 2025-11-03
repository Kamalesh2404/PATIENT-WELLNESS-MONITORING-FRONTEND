import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Doctor } from '../Components/doctor/doctor'; 
import { Patient } from '../Models/Patient';
import { ApiResponse } from '../Models/ApiResponse';
import { DoctorSignupRequest } from '../Models/DoctorSignupRequest'; 
import { PatientSignupRequest } from '../Models/PatientSignupRequest'; 
import { LoginRequest } from '../Models/LoginRequest'; 
import { ChangePasswordRequest } from '../Models/ChangePasswordRequest';
import { DoctorSignupResponse } from '../Models/DoctorSignupResponse';
import { DoctorLoginResponse } from '../Models/DoctorLoginResponse';
import { PatientSignupResponse } from '../Models/PatientSignupResponse';
import { PatientLoginResponse } from '../Models/PatientLoginResponse';

@Injectable({ providedIn: 'root' })
export class Authentication {
    
    private baseUrl = 'http://localhost:8081/api/v1/auth';
    private http: HttpClient = inject(HttpClient);
    private token:string = "";
    public setToken(token:string):void{
      this.token=token;
    }
    private getToken():string{
      return this.token;
    }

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

    registerDoctor(request: DoctorSignupRequest): Observable<ApiResponse<DoctorSignupResponse>> {
        return this.http
            .post<ApiResponse<DoctorSignupResponse>>(`${this.baseUrl}/doctor-register`, request)
            .pipe(catchError(this.handleError<ApiResponse<DoctorSignupResponse>>()));
    }

    getAllDoctors(): Observable<ApiResponse<Doctor[]>> {
        return this.http
            .get<ApiResponse<Doctor[]>>(`${this.baseUrl}/doctor-all`)
            .pipe(catchError(this.handleError<ApiResponse<Doctor[]>>()));
    }

    loginDoctor(request: LoginRequest): Observable<ApiResponse<DoctorLoginResponse>> {
        return this.http
            .post<ApiResponse<DoctorLoginResponse>>(`${this.baseUrl}/login-doctor`, request)
            .pipe(catchError(this.handleError<ApiResponse<DoctorLoginResponse>>()));
    }
    
    registerPatient(request: PatientSignupRequest): Observable<ApiResponse<PatientSignupResponse>> {
        return this.http
            .post<ApiResponse<PatientSignupResponse>>(`${this.baseUrl}/register-patient`, request)
            .pipe(catchError(this.handleError<ApiResponse<PatientSignupResponse>>()));
    }

    loginPatient(request: LoginRequest): Observable<ApiResponse<PatientLoginResponse>> {
        return this.http
            .post<ApiResponse<PatientLoginResponse>>(`${this.baseUrl}/login-patient`, request)
            .pipe(catchError(this.handleError<ApiResponse<PatientLoginResponse>>()));
    }

    getAllPatientDetails(): Observable<ApiResponse<Patient[]>> {
        return this.http
            .get<ApiResponse<Patient[]>>(`${this.baseUrl}/patient-details`)
            .pipe(catchError(this.handleError<ApiResponse<Patient[]>>()));
    }

    changePassword(
        request: ChangePasswordRequest
    ): Observable<ApiResponse<string>> {
        return this.http
            .patch<ApiResponse<string>>(
                `${this.baseUrl}/changepassword`,
                request
            )
            .pipe(catchError(this.handleError<ApiResponse<string>>()));
    }
}