import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Societe } from 'src/app/model/societe';
import { SocieteFilterCriteria } from 'src/app/model/societe-filter-criteria';
import { SocieteService } from 'src/app/services/societe.service';

@Component({
  selector: 'app-societies-list',
  templateUrl: './societies-list.component.html',
  styleUrls: ['./societies-list.component.scss']
})
export class SocietiesListComponent implements OnInit {

  listSocieties: Societe[] = [];
  society!: Societe;
  selectedSociety : Societe = new Societe();
  filterText: any;
  filterForm!: FormGroup;

  constructor(private fb: FormBuilder, private societeService: SocieteService) {
    this.filterForm = this.fb.group({
      nomSociete: [''],
      adresse: [''],
      secteurActivite: [''],
      societeCreationDate: [null],
      usernameOwner: [null]
    })
   }

  ngOnInit(): void {
    this.getAllSocieties();
  }

  getAllSocieties(){
    this.societeService.getAllSocieties().subscribe(
      (data: Societe[] )=> {
        this.listSocieties = data ;
        console.log("societes: ", this.listSocieties);
      },
      error => {
        console.error('Erreur lors de la récupération des societés', error);
      }
    )
  }

  onFilter() {
    const criteria: SocieteFilterCriteria = this.filterForm.value;
    this.societeService.filterSocieties(criteria).subscribe(
      response => {
        this.listSocieties = response;
      },
      error => {
        console.error('Erreur lors de la récupération des superviseurs', error);

        alert('Une erreur est survenue lors de la récupération des superviseurs.');
      }

    )
  }

  voirDetails(idSociete: number) {
    this.societeService.getSociety(idSociete).subscribe(
      resultat => {
        this.selectedSociety = resultat;
      },
      error => {
        console.log('Erreur lors de la récupération du societe', error);
        alert('Une erreur est survenue lors de la récupération du societe');
      }
    )
  }





}
