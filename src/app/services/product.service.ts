import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Product, SearchRequest } from '../models/product.model';
import { IProductService } from './product.service.interface';

@Injectable({ providedIn: 'root' })
export class ProductService implements IProductService {
  // Relative path — ApiInterceptor prepends environment.apiBaseUrl
  private readonly base = '/products';

  constructor(private http: HttpClient) {}

  search(criteria: SearchRequest): Observable<Product[]> {
    return this.http
      .post<Product[]>(`${this.base}/search`, criteria)
      .pipe(catchError(this.handleError));
  }

  getById(id: number): Observable<Product> {
    return this.http
      .get<Product>(`${this.base}/${id}`)
      .pipe(catchError(this.handleError));
  }

  getCategories(): Observable<string[]> {
    return this.http
      .get<string[]>(`${this.base}/categories`)
      .pipe(catchError(this.handleError));
  }

  private handleError(err: HttpErrorResponse): Observable<never> {
    let message = 'An unexpected error occurred.';
    if (err.status === 0) {
      message = 'Cannot reach the server. Is the API running?';
    } else if (err.status === 404) {
      message = 'Resource not found.';
    } else if (err.error?.message) {
      message = err.error.message;
    }
    return throwError(() => new Error(message));
  }
}
