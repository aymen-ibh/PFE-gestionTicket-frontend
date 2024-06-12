import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Client } from '../model/client';
import { ClientFilterCriteria } from '../model/client-filter-criteria';

@Injectable({
  providedIn: 'root'
})
export class ClientService {

  private host: string = environment.apiUrl;

  constructor(private http:HttpClient) { }

  public getAllClients():Observable<any[]>{
    return this.http.get<Client[]>(`${this.host}/client`);
  }

  public getClient(idClient: number):Observable<any>{
    return this.http.get<Client[]>(`${this.host}/client/${idClient}`);
  }

  public filterClient(criteria: ClientFilterCriteria):Observable<any>{
    return this.http.post<Client[]>(`${this.host}/client/search`,criteria);
  }

  public getClientsBySociete(idSociete: any):Observable<any[]>{
    return this.http.get<Client[]>(`${this.host}/client/${idSociete}/clients`);
  }
}
