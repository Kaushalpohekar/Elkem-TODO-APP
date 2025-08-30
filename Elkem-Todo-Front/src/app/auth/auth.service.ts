import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { EncryptService } from '../encrypt.service';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private token: string | null = null;
  private readonly API_URL = environment.apiUrl;

  constructor(private http: HttpClient, private router: Router, private cookieService: CookieService, private crpto: EncryptService) { }

  login(loginData: any): Observable<any> {
    return this.http.post(`${this.API_URL}/login`, loginData).pipe(
      catchError(this.handleError)
    );
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  setUserType(userType: string): void {
    const encryptedUserType = this.crpto.encryptData(userType);
    this.cookieService.set('userType', encryptedUserType, { path: '/' });
  }

  getUserType(): string | null {
    const encryptedUserType = this.cookieService.get('userType');
    return encryptedUserType ? this.crpto.decryptData(encryptedUserType) : null;
  }

  setUserMail(personalemail: string): void {
    const encryptedPersonalemail = this.crpto.encryptData(personalemail);
    this.cookieService.set('personalemail', encryptedPersonalemail, { path: '/' });
  }

  getUserMail(): string | null {
    const encryptedPersonalemail = this.cookieService.get('personalemail');
    return encryptedPersonalemail ? this.crpto.decryptData(encryptedPersonalemail) : null;
  }

  setToken(token: string): void {
    this.token = this.crpto.encryptData(token);
    this.cookieService.set('token', this.token, { path: '/' });
    this.getUserDetails();
  }

  getToken(): string | null {
    const encryptedToken = this.cookieService.get('token');
    return encryptedToken ? this.crpto.decryptData(encryptedToken) : null;
  }

  setUserId(userId: string): void {
    const encryptedUserId = this.crpto.encryptData(userId);
    this.cookieService.set('UserId', encryptedUserId, { path: '/' });
  }

  getUserId(): string | null {
    const encryptedUserId = this.cookieService.get('UserId');
    return encryptedUserId ? this.crpto.decryptData(encryptedUserId) : null;
  }

  logout(): void {
    this.cookieService.deleteAll('/');
    this.token = null;
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 500);
  }

  getUserDetails(): void {
    const sessionToken = this.getToken();

    if (sessionToken) {
      const requestBody = { sessionToken: sessionToken };
      this.http.post(`${this.API_URL}/user`, requestBody).pipe(
        catchError(this.handleError)
      ).subscribe(
        (encryptUser: any) => {
          const user = this.crpto.decryptData(encryptUser);
          const userType = user?.usertype;
          const userId = user?.userid;
          const personalemail = user?.personalemail;

          if (userType && userId && personalemail) {
            this.setUserType(userType);
            this.setUserMail(personalemail);
            this.setUserId(userId);
          } else {
            this.handleError("Invalid user data received");
          }
        },
        error => this.handleError(error)
      );
    }
  }

  private handleError(error: any): Observable<never> {
    let errorMessage = 'An error occurred';
    if (error) {
      if (error.error instanceof ErrorEvent) {
        errorMessage = error.error.message || errorMessage;
      } else {
        errorMessage = `Server Error: ${error.status || 'Unknown'}\nMessage: ${error.message || 'Unknown'}`;
      }
    }
    return throwError(errorMessage);
  }
}
