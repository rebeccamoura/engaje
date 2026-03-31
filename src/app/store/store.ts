import { Component, DestroyRef, inject, signal } from '@angular/core';
import { Navbar } from '../shared/navbar/navbar';
import { MatDialog } from '@angular/material/dialog';
import { IProduct } from './interfaces/IProduct';
import { Card } from '../shared/card/card';
import { BuyProductModal } from './modals/buy-product-modal/buy-product-modal';
import { CreateProductModal } from './modals/create-product-modal/create-product-modal';
import { StoreService } from './services/store';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-store',
  imports: [Navbar, Card],
  templateUrl: './store.html',
  styleUrl: './store.scss',
})
export class Store {
	private _products = signal<IProduct[]>([]);
	public products = this._products.asReadonly();
	private _storeService = inject(StoreService);
	private _destroyRef = inject(DestroyRef);
	
	constructor( private _matDialog: MatDialog ) {
		this.getProducts();
	}

	public getProducts(): void {
		this._storeService.getProducts(false)
		.pipe(takeUntilDestroyed(this._destroyRef))
		.subscribe((products) => {
			this._products.set(products);
		});
	}

	public openCreateProductModal(): void {
		const dialogRef = this._matDialog.open(CreateProductModal, {
			disableClose: true
		})

		dialogRef.afterClosed()
		.pipe(takeUntilDestroyed(this._destroyRef))
		.subscribe((hasNewProduct) => {
			if (hasNewProduct) {
				this.getProducts();
			}
		})
	}

	public openBuyProductModal(product: IProduct): void {
		this._matDialog.open(BuyProductModal, {
			disableClose: true,
			data: product
		})
	}
}
