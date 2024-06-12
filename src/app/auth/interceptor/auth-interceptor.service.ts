import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { AuthService } from '../auth.service';


@Injectable({
  providedIn: 'root'
})
export class AuthInterceptorService implements HttpInterceptor {
  private publicUrlPatterns: string[] = [];
  private host: string = environment.apiUrl;

  constructor(private authService: AuthService) {
    let publicUrlsSpringPatterns: string[] = environment.publicUrls;
    let hostPattern = this.host.replace("/", "\/");
  }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    if (this.isRequestUrlMatches(request.url)) {
      request = this.injectAuthToken(request);
    }
    return next.handle(request);
  }

  private injectAuthToken(request: HttpRequest<any>) {
    this.authService.loadToken();
    const token = this.authService.getToken();
    request = request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return request;
  }

  public isRequestUrlMatches(requestUrl: string): boolean {
    return requestUrl.includes(this.host) &&
      !this.publicUrlPatterns.some(urlPattern => requestUrl.match(urlPattern));
  }
}
