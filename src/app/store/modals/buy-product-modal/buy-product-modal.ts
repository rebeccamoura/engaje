import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { IProduct } from '../../interfaces/IProduct';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-buy-product-modal',
  imports: [CurrencyPipe],
  templateUrl: './buy-product-modal.html',
  styleUrl: './buy-product-modal.scss',
})
export class BuyProductModal {
	constructor( @Inject(MAT_DIALOG_DATA) public product: IProduct ) {}
}
