import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Projet } from '../model/projet';
import { ProjetFilterCriteria } from '../model/projet-filter-criteria';

@Injectable({
  providedIn: 'root'
})
export class ProjetService {
  private host: string = environment.apiUrl;
  constructor(private http:HttpClient) { }

  public getAllProjects(idSociete: number):Observable<any[]>{
    return this.http.get<Projet[]>(`${this.host}/projet/${idSociete}/myProjects`)
  }

  public getClientProjects(idClient: number):Observable<any[]>{
    return this.http.get<Projet[]>(`${this.host}/projet/${idClient}/clientProjects`)
  }

  public getManagerProjects(idManager: number):Observable<any[]>{
    return this.http.get<Projet[]>(`${this.host}/projet/${idManager}/managerProjects`)
  }

  public getProject(idProjet: number):Observable<any>{
    return this.http.get<Projet[]>(`${this.host}/projet/${idProjet}`)
  }

  public addProject(project: Projet){
    return this.http.post<Projet>(`${this.host}/projet/ajouterProjet`,project);
  }

  public filterProject(criteria: ProjetFilterCriteria){
    return this.http.post<Projet[]>(`${this.host}/projet/search`, criteria);
  }

  public countManagerProjects(managerId: number): Observable<number>{
    return this.http.get<number>(`${this.host}/projet/count/manager/${managerId}`);
  }
  public countClientProejcts(clientId: number): Observable<number>{
    return this.http.get<number>(`${this.host}/projet/count/client/${clientId}`);
  }
}
