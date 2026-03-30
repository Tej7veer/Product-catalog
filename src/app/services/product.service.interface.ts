import { Observable } from 'rxjs';
import { Product, SearchRequest } from '../models/product.model';

export interface IProductService {
  search(criteria: SearchRequest): Observable<Product[]>;
  getById(id: number): Observable<Product>;
  getCategories(): Observable<string[]>;
}

export const PRODUCT_SERVICE = 'IProductService';
