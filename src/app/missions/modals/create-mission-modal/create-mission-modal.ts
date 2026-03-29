import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-create-mission-modal',
  imports: [ReactiveFormsModule, MatInputModule],
  templateUrl: './create-mission-modal.html',
  styleUrl: './create-mission-modal.scss',
})
export class CreateMissionModal {
	public newMissionForm: FormGroup;
	constructor( private _formBuilder: FormBuilder ) {
		this.newMissionForm = this._formBuilder.group({
			title: ["", Validators.required],
			description: ["", Validators.required],
			value: [null, Validators.required]
		})
	}

	createMission(): void {}
}
