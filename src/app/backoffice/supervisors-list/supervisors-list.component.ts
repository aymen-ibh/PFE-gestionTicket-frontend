import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import * as bootstrap from 'bootstrap';
import { Superviseur } from 'src/app/model/superviseur';
import { SuperviseurFilterCriteria } from 'src/app/model/superviseur-filter-criteria';
import { SuperviseurService } from 'src/app/services/superviseur.service';

@Component({
  selector: 'app-supervisors-list',
  templateUrl: './supervisors-list.component.html',
  styleUrls: ['./supervisors-list.component.scss']
})
export class SupervisorsListComponent implements OnInit {

  listSupervisors: Superviseur[] = [];
  supervisor!: Superviseur
  slectedSupervisor!: Superviseur
  selectedSupervisor: Superviseur = new Superviseur();
  filterText:any;
  filterForm!: FormGroup;
  constructor(private fb: FormBuilder,private superviseurService: SuperviseurService) {
    this.filterForm = this.fb.group({
      firstName: [''],
      lastName: [''],
      username: [''],
      email: [''],
      birthDate: [null],
      isActif: [null],
      nomSociete: [null]
    })
   }

  ngOnInit(): void {
    this.getAllSupervisors();
  }

  getAllSupervisors(){
    this.superviseurService.getAllSupervisors().subscribe(
      (data: Superviseur[]) => {
        this.listSupervisors = data;
        console.log("supervisors: ", this.listSupervisors);
        this.listSupervisors.forEach(sup => console.log("valeur de isactif:",sup.actif));
      },
      error => {
        console.error('Erreur lors de la récupération des superviseurs', error);
      }
    );

  }

  toggleActive(idSuperviseur: number, event: Event) {
    const checkbox = event.target as HTMLInputElement;
    this.superviseurService.changeStatus(idSuperviseur, checkbox.checked).subscribe(
      response => {
        const index = this.listSupervisors.findIndex(s => s.idSuperviseur === idSuperviseur);
      if (index !== -1) {
        this.listSupervisors[index].actif = checkbox.checked;
      }
        console.log('État du superviseur modifié avec succès');
      },
      error => {
        console.error('Erreur lors de la modification de l’état du superviseur', error);
      }
    );

  }

  trackBySuperviseur(index: number, superviseur: Superviseur): number {
    return superviseur.idSuperviseur;
  }

  onSubmit() {
    this.superviseurService.updateSupervisor(this.selectedSupervisor.idSuperviseur,this.selectedSupervisor).subscribe(
      response => {

        this.getAllSupervisors();
      },
      error => {
        console.error('Erreur lors de la mise à jour du superviseur', error);
      }
    );
  }

  onFilter() {
    const criteria: SuperviseurFilterCriteria = this.filterForm.value;
    this.superviseurService.filterSupervisors(criteria).subscribe(
      response => {
        this.listSupervisors = response;
      },
      error => {
        console.error('Erreur lors de la récupération des superviseurs', error);

        alert('Une erreur est survenue lors de la récupération des superviseurs.');
      }

    )
  }

  voirDetails(idSuperviseur: number) {
    this.superviseurService.getSupervisor(idSuperviseur).subscribe(
      resultat => {
        this.selectedSupervisor = resultat;
      },
      error => {
        console.log('Erreur lors de la récupération du superviseur', error);
        alert('Une erreur est survenue lors de la récupération du superviseur');
      }
    )
    }

}
