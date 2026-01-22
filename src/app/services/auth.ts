import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthLogin } from '../model/authlogin';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private apiUrl = 'http://localhost:3000/users';
  constructor(private http: HttpClient) {}
  registerUser(userDetails: AuthLogin) {
    return this.http.post(this.apiUrl, userDetails);
  }

  getUserByEmail(email: string): Observable<AuthLogin[]> {
    return this.http.get<AuthLogin[]>(`${this.apiUrl}?email=${email}`);
  }
}
