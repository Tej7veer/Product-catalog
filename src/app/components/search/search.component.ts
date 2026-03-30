import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ProductService } from '../../services/product.service';
import { Product, SearchRequest } from '../../models/product.model';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss']
})
export class SearchComponent implements OnInit, OnDestroy {
  categories: string[] = [];
  results: Product[] = [];
  isLoading = false;
  hasSearched = false;
  errorMessage: string | null = null;

  criteria: SearchRequest = {
    name: '',
    category: '',
    brand: '',
    minPrice: undefined,
    maxPrice: undefined
  };

  /** Emits once on destroy — automatically cancels all subscriptions */
  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly productService: ProductService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.productService
      .getCategories()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (cats) => (this.categories = cats),
        error: (err) => (this.errorMessage = err.message)
      });

    this.onSearch();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSearch(): void {
    this.isLoading = true;
    this.hasSearched = true;
    this.errorMessage = null;

    const payload: SearchRequest = {
      name:      this.criteria.name      || undefined,
      category:  this.criteria.category  || undefined,
      brand:     this.criteria.brand     || undefined,
      minPrice:  this.criteria.minPrice,
      maxPrice:  this.criteria.maxPrice
    };

    this.productService
      .search(payload)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.results = data;
          this.isLoading = false;
        },
        error: (err) => {
          this.errorMessage = err.message;
          this.isLoading = false;
        }
      });
  }

  onReset(): void {
    this.criteria = {
      name: '', category: '', brand: '',
      minPrice: undefined, maxPrice: undefined
    };
    this.onSearch();
  }

  goToDetail(id: number): void {
    this.router.navigate(['/product', id]);
  }

  trackById(_index: number, product: Product): number {
    return product.id;
  }
}
