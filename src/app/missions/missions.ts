import { Component } from '@angular/core';
import { Navbar } from '../shared/navbar/navbar';
import { Card } from '../shared/card/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CreateMissionModal } from './modals/create-mission-modal/create-mission-modal';
import { IMission } from './interfaces/IMission';
import { CompleteMissionModal } from './modals/complete-mission-modal/complete-mission-modal';

@Component({
  selector: 'app-missions',
  imports: [Navbar, Card, MatDialogModule],
  templateUrl: './missions.html',
  styleUrl: './missions.scss',
})
export class Missions {
	public missions: IMission[] = [
		{
			id: 1,
			title: "Missão um",
			description: "Descrição um",
			value: 50
		},
		{
			id: 2,
			title: "Missão dois",
			description: "Descrição dois",
			value: 25
		},
		{
			id: 3,
			title: "Missão três",
			description: "Descrição três",
			value: 50
		},
		{
			id: 4,
			title: "Missão quatro",
			description: "Descrição quatro",
			value: 25
		}
	];

	//public missions: IMission[] = []

	constructor( private matDialog: MatDialog ) {}

	public openCreateMissionModal() {
		this.matDialog.open(CreateMissionModal, {
			disableClose: true
		})
	}

	public openCompleteMissionModal(mission: IMission) {
		this.matDialog.open(CompleteMissionModal, {
			disableClose: true,
			data: mission
		})
	}
}
