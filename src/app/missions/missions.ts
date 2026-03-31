import { Component, DestroyRef, inject, signal } from '@angular/core';
import { Navbar } from '../shared/navbar/navbar';
import { Card } from '../shared/card/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CreateMissionModal } from './modals/create-mission-modal/create-mission-modal';
import { IMission } from './interfaces/IMission';
import { CompleteMissionModal } from './modals/complete-mission-modal/complete-mission-modal';
import { MissionsService } from './services/missions';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-missions',
  imports: [Navbar, Card, MatDialogModule],
  templateUrl: './missions.html',
  styleUrl: './missions.scss',
})
export class Missions {
	private _missionsService = inject(MissionsService);
	private _missions = signal<IMission[] | null>([]);
	public missions = this._missions.asReadonly();
	private _destroyRef = inject(DestroyRef)

	constructor( private _matDialog: MatDialog ) {
		this.getMissions();
	}

	public getMissions(): void {
		this._missionsService.getMissions()
		.pipe(takeUntilDestroyed(this._destroyRef))
		.subscribe((missions) => {
			this._missions.set(missions);
		})
	}

	public openCreateMissionModal() {
		const dialogRef = this._matDialog.open(CreateMissionModal, {
			disableClose: true
		})

		dialogRef.afterClosed()
		.pipe(takeUntilDestroyed(this._destroyRef))
		.subscribe((hasNewMission) => {
			if (hasNewMission) {
				this.getMissions();
			}
		})
	}

	public openCompleteMissionModal(mission: IMission) {
		this._matDialog.open(CompleteMissionModal, {
			disableClose: true,
			data: mission
		})
	}
}
