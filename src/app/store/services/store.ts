import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IProduct } from '../interfaces/IProduct';

@Injectable({
	providedIn: 'root',
})
export class StoreService {
	private http = inject(HttpClient);

	public getProducts(isAchieved: boolean): Observable<IProduct[]> {
		console.log("gget productS:", isAchieved)
		let params = new HttpParams();
		params = params.set("is_achieved", isAchieved)
		console.log("params:", params)
		return this.http.get<IProduct[]>('/api/products', { params });
	};

	public createProduct(product: IProduct): Observable<IProduct> {
		return this.http.post<IProduct>("/api/products", product);
	};
}
