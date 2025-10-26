import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Product, StockQueryResponse } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private productApiUrl = 'http://localhost:8081/api/products';
  private stockApiUrl = 'http://localhost:8082/api/stock/query';

  constructor(private http: HttpClient) { }

  // Product Service APIs
  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.productApiUrl)
      .pipe(catchError(this.handleError));
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.productApiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  createProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.productApiUrl, product)
      .pipe(catchError(this.handleError));
  }

  updateProduct(id: number, product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.productApiUrl}/${id}`, product)
      .pipe(catchError(this.handleError));
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.productApiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  // Stock Query Service API
  queryStock(productId: number): Observable<StockQueryResponse> {
    return this.http.get<StockQueryResponse>(`${this.stockApiUrl}/${productId}`)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Ocorreu um erro desconhecido!';

    if (error.error instanceof ErrorEvent) {
      // Erro do lado do cliente
      errorMessage = `Erro: ${error.error.message}`;
    } else {
      // Erro do lado do servidor
      errorMessage = error.error?.message || `Erro ${error.status}: ${error.statusText}`;
    }

    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}

