import { Component } from '@angular/core';
import { Navbar } from '../shared/navbar/navbar';

@Component({
  selector: 'app-profile',
  imports: [Navbar],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile {
	constructor() {}

	public getCompletedMissions(): void {}
}
