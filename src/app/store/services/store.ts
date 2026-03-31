import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IProduct } from '../interfaces/IProduct';

@Injectable({
	providedIn: 'root',
})
export class StoreService {
	private http = inject(HttpClient);

	public getProducts(): Observable<IProduct[]> {
		return this.http.get<IProduct[]>('/api/products');
	};

	public createProduct(product: IProduct): Observable<IProduct> {
		return this.http.post<IProduct>("/api/products", product);
	};
}
