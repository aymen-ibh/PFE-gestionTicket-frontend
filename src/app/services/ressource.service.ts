import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Ressource } from '../model/ressource';
import { RessourceFilterCriteria } from '../model/ressource-filter-criteria';

@Injectable({
  providedIn: 'root'
})
export class RessourceService {

  private host: string = environment.apiUrl;

  constructor(private http:HttpClient) { }

  public getAllRessources():Observable<any[]>{
    return this.http.get<Ressource[]>(`${this.host}/ressource`);
  }

  public getRessourcesBySocieteId(idSociete: any): Observable<any[]>{
    return this.http.get<Ressource[]>(`${this.host}/ressource/${idSociete}/ressources`)
  }

  public getRessourceByTicket(idTicket: number): Observable<any[]> {
    return this.http.get<Ressource[]>(`${this.host}/ressource/ticket/${idTicket}`)
  }

  public getRessource(idRessource: number):Observable<any>{
    return this.http.get<Ressource[]>(`${this.host}/ressource/${idRessource}`);
  }

  public getRessourceNotAssignedToTicketBySociete(idSociete: number, idTicket: number){
    return this.http.get<Ressource[]>(`${this.host}/ressource/ticket/${idSociete}/${idTicket}`)
  }

  public getRessourcesByProjectId(idProjet: number): Observable<any[]> {
    return this.http.get<Ressource[]>(`${this.host}/ressource/projectRessources/${idProjet}`);
  }

  public filterRessource(criteria: RessourceFilterCriteria):Observable<any>{
    return this.http.post<Ressource[]>(`${this.host}/ressource/search`,criteria);
  }
}
