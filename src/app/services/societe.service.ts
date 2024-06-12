import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Societe } from '../model/societe';
import { SocieteFilterCriteria } from '../model/societe-filter-criteria';

@Injectable({
  providedIn: 'root'
})
export class SocieteService {

  private host: string = environment.apiUrl;

  constructor(private http: HttpClient) { }

 public getAllSocieties():Observable<Societe[]>{
    return this.http.get<Societe[]>(`${this.host}/societe`);
  }

  public getSociety(idSuperviseur: number):Observable<any>{
    return this.http.get<Societe>(`${this.host}/societe/${idSuperviseur}`);
  }

  public filterSocieties(criteria: SocieteFilterCriteria):Observable<any>{
    return this.http.post<Societe>(`${this.host}/societe/search`,criteria);
  }

}
