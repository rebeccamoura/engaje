import { Component, DestroyRef, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MissionsService } from '../../services/missions';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-create-mission-modal',
  imports: [ReactiveFormsModule, MatInputModule, MatDialogModule],
  templateUrl: './create-mission-modal.html',
  styleUrl: './create-mission-modal.scss',
})
export class CreateMissionModal {
	public newMissionForm: FormGroup;
	private _missionsService = inject(MissionsService);
	private _destroyRef = inject(DestroyRef)
	constructor( private _formBuilder: FormBuilder, private _dialogRef: MatDialogRef<CreateMissionModal> ) {
		this.newMissionForm = this._formBuilder.group({
			title: ["", Validators.required],
			description: ["", Validators.required],
			value: [null, Validators.required]
		})
	}

	public createMission(): void {
		this._missionsService.createMission(this.newMissionForm.value)
		.pipe(takeUntilDestroyed(this._destroyRef))
		.subscribe({
			next: (mission) => {
				this._dialogRef.close(true)
			}
		})
	}
}
