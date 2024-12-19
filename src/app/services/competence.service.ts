import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Competence } from '../model/competence';
import { CompetenceRessource } from '../model/competence-ressource';

@Injectable({
  providedIn: 'root'
})
export class CompetenceService {

  private host: string = environment.apiUrl;

  constructor(private http: HttpClient) { }


  // Récupérer la liste des compétences disponibles
  getCompetences(ressourceId: number): Observable<CompetenceRessource[]> {
    return this.http.get<CompetenceRessource[]>(`${this.host}/ressourceSkills/ressource/${ressourceId}`);
  }

  // Ajouter une compétence pour une ressource spécifique
  addCompetenceForResource(ressourceId: number, competenceId: number, niveau: string): Observable<any> {
    const payload = { ressourceId, competenceId, niveau };
    return this.http.post(`${this.host}/ressourceSkills/add`, payload);
  }

  // Modification de la competence ressource par une ressource
  updateCompetenceRessource(idCR: number, niveauMaitrise: string): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });
    const payload = { niveauMaitrise };
    return this.http.put<any>(`${this.host}/ressourceSkills/update/${idCR}`, payload, { headers });
  }

  // Suppression d'une competenceRessource
  deleteCompetenceRessource(idCR: number): Observable<void> {
    return this.http.delete<void>(`${this.host}/ressourceSkills/delete/${idCR}`);
  }

  // Lister les competencesRessource par societe et etat "Pending" pour le manager
  getCompetencesEnAttente(idSociete: number): Observable<CompetenceRessource[]> {
    return this.http.get<CompetenceRessource[]>(`${this.host}/ressourceSkills/${idSociete}/pending`);
  }

  // Changer le statut de validation du competenceRessource par un manager
  updateStatutValidation(idCR: number, statut: String): Observable<CompetenceRessource> {
    const payload = { statutValidation: statut };
    return this.http.put<CompetenceRessource>(`${this.host}/ressourceSkills/validate/${idCR}`, payload);
  }

  // Creation d'une nouvelle compétene
  createCompetence(competence: Competence): Observable<Competence> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json', // Spécifie le type de contenu
    });
    return this.http.post<Competence>(`${this.host}/skills/create`, competence, { headers });
  }

  // Recherche des competences pour l'autocompletion
  searchCompetences(term: string): Observable<Competence[]> {
    return this.http.get<Competence[]>(`${this.host}/skills/search?term=${term}`);
  }

}
