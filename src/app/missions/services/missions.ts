import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IMission } from '../interfaces/IMission';
import { Observable } from 'rxjs';

@Injectable({
	providedIn: 'root',
})
export class MissionsService {
	private http = inject(HttpClient);

	public getMissions() {
		return this.http.get<any>('/api/missions');
	}

	public createMission(mission: IMission): Observable<IMission> {
		return this.http.post<IMission>("/api/missions", mission);
	}

	public createProduct() {}
}
