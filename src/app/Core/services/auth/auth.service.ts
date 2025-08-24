import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Auth } from '../../../shared/interface/auth';
import { jwtDecode } from "jwt-decode";
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // علشان نتابع حالة اليوزر (مسجل دخول ولا لأ)
  userData = new BehaviorSubject<any>(null);

  private baseUrl = 'https://ecommerce.routemisr.com/api/v1/auth';

  constructor(private http: HttpClient, private route: Router) {
    // لو فيه توكن مخزون بالفعل (يعني المستخدم عامل login قبل كده)
    if (localStorage.getItem('token')) {
      this.gettokenandUserData();
    }
  }

  register(formData: Auth): Observable<any> {
    return this.http.post(`${this.baseUrl}/signup`, formData);
  }

  login(formData: Partial<Auth>): Observable<any> {
    return this.http.post(`${this.baseUrl}/signin`, formData);
  }

  // استدعاء بعد اللوجين علشان نفك التوكن ونخزن بيانات اليوزر
  gettokenandUserData() {
    const tokenData = localStorage.getItem('token') || '';
    if (tokenData) {
      const decoded: any = jwtDecode(tokenData);
      this.userData.next(decoded);  // نحدّث الـ BehaviorSubject
      console.log('Decoded User Data:', decoded);
    }
  }

  // نسجل الخروج
  logOut() {
    localStorage.removeItem('token');
    this.userData.next(null);
    this.route.navigate(['login']);
  }
}
