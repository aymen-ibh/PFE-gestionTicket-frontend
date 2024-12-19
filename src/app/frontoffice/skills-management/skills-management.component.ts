import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/auth/auth.service';
import { CompetenceRessource } from 'src/app/model/competence-ressource';
import { CompetenceService } from 'src/app/services/competence.service';

@Component({
  selector: 'app-skills-management',
  templateUrl: './skills-management.component.html',
  styleUrls: ['./skills-management.component.scss']
})
export class SkillsManagementComponent implements OnInit {

  competencesEnAttente: CompetenceRessource[] = [];

  constructor(private competenceService: CompetenceService,
              public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.chargerCompetencesEnAttente();
  }

  // Charger les competences en attente pour le manager
  chargerCompetencesEnAttente(): void {
    const idSociete = this.authService.getIdSociete()
    this.competenceService.getCompetencesEnAttente(Number(idSociete)).subscribe(
      (data) => {
        this.competencesEnAttente = data;
      },
      (error) => {
        console.error('Error while charging pending skills!', error);
      }
    )
  }

  // Mettre à jour le statut de validation d'une compétence
  mettreAJourStatut(idCR: number, statut: string): void {
    this.competenceService.updateStatutValidation(idCR, statut).subscribe(
      () => {
        // Mettre à jour la liste des compétences en attente après la modification
        this.competencesEnAttente = this.competencesEnAttente.filter(c => c.idCR !== idCR);
      },
      (error) => {
        console.error(`Erreur lors de la mise à jour du statut de la compétence ${idCR} :`, error);
      }
    );
  }

}
