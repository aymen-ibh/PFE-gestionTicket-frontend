import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserServiceService {

  private host: string = environment.apiUrl;

  constructor(private http:HttpClient) { }

  getUser(id: number, role: string): Observable<any> {
    switch(role) {
      case 'SUPERVISEUR':
        return this.http.get<any>(`${this.host}/superviseur/${id}`);
      case 'MANAGER':
        return this.http.get<any>(`${this.host}/manager/${id}`);
      case 'CLIENT':
        return this.http.get<any>(`${this.host}/client/${id}`);
      case 'RESSOURCE':
        return this.http.get<any>(`${this.host}/ressource/${id}`);
      default:
        throw new Error('Unknown role');
    }
  }

}
