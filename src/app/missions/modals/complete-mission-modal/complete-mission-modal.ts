import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { IMission } from '../../interfaces/IMission';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-complete-mission-modal',
  imports: [CurrencyPipe],
  templateUrl: './complete-mission-modal.html',
  styleUrl: './complete-mission-modal.scss',
})
export class CompleteMissionModal {
	constructor(@Inject(MAT_DIALOG_DATA) public mission: IMission) {}
}
