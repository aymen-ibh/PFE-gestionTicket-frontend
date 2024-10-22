import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserServiceService {

  private host: string = environment.apiUrl;

  constructor(private http:HttpClient) { }

  getUserRole(id: number): Observable<string> {
    return this.http.get(`${this.host}/user/${id}/role`, { responseType: 'text' }).pipe(
      map(response => {
        // Manually parsing the text response
        try {
          return JSON.parse(response);
        } catch (e) {
          return response;
        }
      })
    );
  }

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

  uploadProfilePhoto(userId: number, base64Photo: string): Observable<any> {
    const body = {userId, base64Photo};

    return this.http.post<any>(`${this.host}/user/update-photo`, body, {
      headers: new HttpHeaders({
        'Content-Type' : 'application/json'
      })
    });
  }

}
