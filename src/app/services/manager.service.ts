import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Manager } from '../model/manager';
import { ManagerFilterCriteria } from '../model/manager-filter-criteria';

@Injectable({
  providedIn: 'root'
})
export class ManagerService {

  private host: string = environment.apiUrl;

  constructor(private http:HttpClient) { }

  public getAllManagers():Observable<any[]>{
    return this.http.get<Manager[]>(`${this.host}/manager`);
  }

  public getManager(idManager: number):Observable<any>{
    return this.http.get<Manager[]>(`${this.host}/manager/${idManager}`);
  }

  public filterManager(criteria: ManagerFilterCriteria):Observable<any>{
    return this.http.post<Manager[]>(`${this.host}/manager/search`,criteria);
  }

  public getManagersBySociete(idSociete: any){
    return this.http.get<Manager[]>(`${this.host}/manager/${idSociete}/managers`);
  }
}
