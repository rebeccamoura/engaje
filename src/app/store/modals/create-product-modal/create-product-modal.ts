import { Component, DestroyRef, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { StoreService } from '../../services/store';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-create-product-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './create-product-modal.html',
  styleUrl: './create-product-modal.scss',
})
export class CreateProductModal {
	public newProductForm: FormGroup;
	private _storeService = inject(StoreService);
	private _destroyRef = inject(DestroyRef)

	constructor( private _formBuilder: FormBuilder, private _dialogRef: MatDialogRef<CreateProductModal> ) {
		this.newProductForm = this._formBuilder.group({
			title: ["", Validators.required],
			description: ["", Validators.required],
			value: [null, Validators.required]
		})
	}

	public createProduct(): void {
		this._storeService.createProduct(this.newProductForm.value)
		.pipe(takeUntilDestroyed(this._destroyRef))
		.subscribe({
			next: (newProduct) => {
				this._dialogRef.close(true)
			}
		});
	}
}
