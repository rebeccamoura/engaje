import { Component } from '@angular/core';

@Component({
  selector: 'app-authentication',
  imports: [],
  templateUrl: './authentication.html',
  styleUrl: './authentication.scss',
})
export class Authentication {
	public isSignUp = false;

	public toggleForm() {
		this.isSignUp = !this.isSignUp;
	}
}
