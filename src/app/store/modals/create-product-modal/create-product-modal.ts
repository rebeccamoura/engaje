import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-product-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './create-product-modal.html',
  styleUrl: './create-product-modal.scss',
})
export class CreateProductModal {
	public newProductForm: FormGroup;
	constructor( private _formBuilder: FormBuilder ) {
		this.newProductForm = this._formBuilder.group({
			title: ["", Validators.required],
			description: ["", Validators.required],
			value: [null, Validators.required]
		})
	}

	public createProduct(): void {}
}
