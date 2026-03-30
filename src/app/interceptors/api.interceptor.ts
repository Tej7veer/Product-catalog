import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

/**
 * Prepends the API base URL to every relative request.
 * Services can use paths like '/products/search' instead of full URLs.
 */
@Injectable()
export class ApiInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    // Only modify relative URLs (leave absolute ones untouched)
    if (req.url.startsWith('/')) {
      const apiReq = req.clone({ url: `${environment.apiBaseUrl}${req.url}` });
      return next.handle(apiReq);
    }
    return next.handle(req);
  }
}
