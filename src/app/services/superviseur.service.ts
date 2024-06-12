import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Superviseur } from '../model/superviseur';
import { SuperviseurFilterCriteria } from '../model/superviseur-filter-criteria';

@Injectable({
  providedIn: 'root'
})
export class SuperviseurService {
  private host: string = environment.apiUrl;

  constructor(private http :HttpClient) { }

  public getAllSupervisors():Observable<Superviseur[]>{
    return this.http.get<Superviseur[]>(`${this.host}/superviseur`);
  }

  public getSupervisor(idSuperviseur: number):Observable<any>{
    return this.http.get<Superviseur>(`${this.host}/superviseur/${idSuperviseur}`);
  }

  public changeStatus(idSuperviseur: number, etatActif: boolean):Observable<any> {
    return this.http.put<Superviseur>(`${this.host}/superviseur/changeStatus/${idSuperviseur}?etatActif=${etatActif}`,{});
  }

  public updateSupervisor(idSuperviseur: number, superviseur: Superviseur):Observable<Superviseur>{
    return this.http.put<Superviseur>(`${this.host}/superviseur/update/${idSuperviseur}`,superviseur);
  }

  public filterSupervisors(superviseurCriteria: SuperviseurFilterCriteria):Observable<any>{
    return this.http.post<Superviseur>(`${this.host}/superviseur/search`,superviseurCriteria);
  }

}
