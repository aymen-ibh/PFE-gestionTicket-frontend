import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Ticket } from '../model/ticket';
import { Observable } from 'rxjs';
import { AuthService } from '../auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class TicketService {

  private host: string = environment.apiUrl;
  constructor(private http: HttpClient, private authService: AuthService) { }

  public addTicket(idProjet: number, ticket: Ticket){
    return this.http.post<Ticket>(`${this.host}/ticket/${idProjet}/addTicket`, ticket);
  }

  public getTicketsByProjectAndEtat(idProjet: number, etat: string): Observable<Ticket[]>{
    let params = new HttpParams();
    if (etat) {
      params = params.set('etat', etat);
    }
    return this.http.get<Ticket[]>(`${this.host}/ticket/${idProjet}/listTickets`, { params })
  }

  public getTicketsByRessourceAndEtat(idRessource: number, etat: string): Observable<Ticket[]>{
    let params = new HttpParams();
    if (etat) {
      params = params.set('etat', etat);
    }
    return this.http.get<Ticket[]>(`${this.host}/ticket/byRessource/${idRessource}`, {params});
  }

  public getTicketsByManager(idManager: number): Observable<Ticket[]>{
    return this.http.get<Ticket[]>(`${this.host}/ticket/byManager/${idManager}`);
  }

  public getTicketsByClient(idClient: number): Observable<Ticket[]>{
    return this.http.get<Ticket[]>(`${this.host}/ticket/byClient/${idClient}`);
  }

  public getTicketsByProject(idProjet: number): Observable<Ticket[]>{
    return this.http.get<Ticket[]>(`${this.host}/ticket/projectTickets/${idProjet}`);
  }

  public getTicketById(idTicket: number){
    return this.http.get<Ticket>(`${this.host}/ticket/${idTicket}`);
  }

  public assignRessourceToTicket(idTicket: number, idRessource: number): Observable<any>{
    return this.http.put<Ticket>(`${this.host}/ticket/${idTicket}/assign/${idRessource}`, {});
  }

  public unassignRessourceFromTicket(idticket: number): Observable<any>{
    return this.http.put<Ticket>(`${this.host}/ticket/${idticket}/unassign`, {});
  }

  public updateTicket(idTicket: number, ticket: Ticket): Observable<Ticket>{
    return this.http.put<Ticket>(`${this.host}/ticket/updateTicket/${idTicket}`, ticket);
  }

  public getSuggestedRessources(idticket: number): Observable<any[]>{
    return this.http.get<any[]>(`${this.host}/ticket/${idticket}/suggested-match`);
  }

  // BI Services

  public getTicketCountByStatus(): Observable<any> {
    const idSociete = this.authService.getIdSociete();
    if (idSociete){
      return this.http.get<any>(`${this.host}/bi-api/ticketCountByStatus?idSociete=${idSociete}`)
    }else {
      throw new Error('ID Société non trouvé');
    }
  }

}
