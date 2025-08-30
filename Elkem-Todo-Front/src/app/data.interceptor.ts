import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';
import { EncryptService } from './encrypt.service';

@Injectable()
export class DataInterceptor implements HttpInterceptor {
  constructor(private cookieService: CookieService, private crpto: EncryptService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const encryptedToken = this.cookieService.get('token');
    const token = encryptedToken ? this.crpto.decryptData(encryptedToken) : null;

    const excludedUrls = ['/login', '/register', '/forgot', '/reset-password'];
    const isExcluded = excludedUrls.some(url => request.url.includes(url));

    if (token && !isExcluded) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }

    return next.handle(request);
  }
}
