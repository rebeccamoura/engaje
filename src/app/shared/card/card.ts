import { CurrencyPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CompleteMissionModal } from '../../missions/modals/complete-mission-modal/complete-mission-modal';
import { IMission } from '../../missions/interfaces/IMission';
import { IProduct } from '../../store/interfaces/IProduct';

@Component({
	selector: 'app-card',
	imports: [CurrencyPipe, MatDialogModule],
	templateUrl: './card.html',
	styleUrl: './card.scss',
})

export class Card {
	public missionOrProduct = input.required<IMission | IProduct>()
	public isMission = input<boolean>(true)
	public clickedConfirmButton = output<IMission>()

	constructor( private _matDialog: MatDialog ) {}

	public clickConfirmButton(): void {
		this.clickedConfirmButton.emit(this.missionOrProduct())
	}
}
