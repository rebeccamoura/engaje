import { Component } from '@angular/core';
import { Navbar } from '../shared/navbar/navbar';
import { MatDialog } from '@angular/material/dialog';
import { IProduct } from './interfaces/IProduct';
import { Card } from '../shared/card/card';
import { BuyProductModal } from './modals/buy-product-modal/buy-product-modal';
import { CreateProductModal } from './modals/create-product-modal/create-product-modal';

@Component({
  selector: 'app-store',
  imports: [Navbar, Card],
  templateUrl: './store.html',
  styleUrl: './store.scss',
})
export class Store {
	public products: IProduct[] = [
		{
			id: 1,
			title: "Produto um",
			description: "Descrição um",
			value: 50
		},
		{
			id: 2,
			title: "Produto dois",
			description: "Descrição dois",
			value: 25
		},
		{
			id: 3,
			title: "Produto três",
			description: "Descrição três",
			value: 50
		},
		{
			id: 4,
			title: "Produto quatro",
			description: "Descrição quatro",
			value: 25
		}
	];

	//public products: IProduct[] = []
	
	constructor( private _matDialog: MatDialog ) {}

	public openCreateProductModal(): void {
		this._matDialog.open(CreateProductModal, {
			disableClose: true
		})
	}

	public openBuyProductModal(product: IProduct): void {
		this._matDialog.open(BuyProductModal, {
			disableClose: true,
			data: product
		})
	}
}
