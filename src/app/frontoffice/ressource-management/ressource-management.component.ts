import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import * as bootstrap from 'bootstrap';
import { AuthService } from 'src/app/auth/auth.service';
import { Ressource } from 'src/app/model/ressource';
import { RessourceFilterCriteria } from 'src/app/model/ressource-filter-criteria';
import { RessourceService } from 'src/app/services/ressource.service';

@Component({
  selector: 'app-ressource-management',
  templateUrl: './ressource-management.component.html',
  styleUrls: ['./ressource-management.component.scss']
})
export class RessourceManagementComponent implements OnInit {

  filterForm!: FormGroup;
  registrationForm!: FormGroup;
  listRessources: Ressource[] = [];
  ressource!: Ressource;
  selectedRessource: Ressource = new Ressource();
  isList:any=false;
  filterText: any;

  constructor(private router: Router,
              private authService: AuthService,
              private ressourceService: RessourceService,
              private fb: FormBuilder,
              private fbFilter: FormBuilder) {
                this.filterForm = this.fbFilter.group({
                  firstName: [''],
                  lastName: [''],
                  username: [''],
                  email: [''],
                  birthDate: [null],
                  isActif: [null],
                  nomTicket: [null]
                })
              }

  ngOnInit(): void {
    this.getAllRessources();
    this.initForm();
  }

  initForm(){
    this.registrationForm = this.fb.group({
      photo: [null],
      email: [
        'example@example.qwe',
        Validators.compose([
          Validators.required,
          Validators.email,
          Validators.minLength(3),
          Validators.maxLength(320),
        ]),
      ],
      username: [
        '',
        Validators.compose([
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(100),
        ]),
      ],
      firstName: [
        '',
        Validators.compose([
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(100),
        ]),
      ],
      lastName: [
        '',
        Validators.compose([
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(100),
        ]),
      ],
      role: ['RESSOURCE'],
      societe:[{idSociete:localStorage.getItem('idSociete')}]
    })
  }

  onRegister() {
    if (this.registrationForm.valid) {
      this.authService.registerCE(this.registrationForm.value).subscribe(
        response => {
            console.log("ajout d'un ressource avec succés!")
            let modal = document.getElementById('addmemberModal');
            if (modal) {
                let bootstrapModal = bootstrap.Modal.getInstance(modal);
                if (bootstrapModal) {
                     bootstrapModal.hide();
                }
             }
             let backdrop = document.querySelector('.modal-backdrop');
             if (backdrop) {
              document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
                backdrop.parentNode!.removeChild(backdrop);});
             }
             location.reload();
             this.getAllRessources();
        },
        error => {
          console.log("Problème lors de l'ajout d'un manager!",error);
        }
      );
    }
    }

    photo:any ;
    recuperPhotoColis(fileInput: any): void {
      this.photo = fileInput.target.files[0];
      const fileReader = new FileReader();
      fileReader.readAsDataURL(this.photo);
      fileReader.onload = (e: any) => {
        console.log('fileReader.result');
        console.log(fileReader.result);
        this.photo = fileReader.result;
        this.registrationForm.get('photo')?.setValue(fileReader.result);
        //this.changePhoto = this.registrForm.get('photoColis')?.value;
        //this.voici1 = true;
      };
    }

    changeToList(){
      this.isList=!this.isList;
    }

    public getAllRessources(){
      this.ressourceService.getRessourcesBySocieteId(localStorage.getItem('idSociete')).subscribe(
        data => {
          this.listRessources = data;
          console.log("ressources: ", this.listRessources);
        },
        error => {
          console.error('Erreur lors de la récupération des ressources', error);
        }
      )
    }

    public voirDetails(idRessource: number){
      this.ressourceService.getRessource(idRessource).subscribe(
        data => {
          this.selectedRessource = data;
        },
        error => {
          console.error('Erreur lors de la récupération du ressource', error);
        }
      )
    }

    viewRessourceProfile(idRessource: number) {
      this.router.navigate(['/home/employe-profile', idRessource]);
    }

    onFilter() {
      const criteria: RessourceFilterCriteria = this.filterForm.value;
      this.ressourceService.filterRessource(criteria).subscribe(
        response => {
          this.listRessources= response;
          console.log("filteredList : ",this.listRessources);
        },
        error => {
          console.error('Erreur lors de la récupération des ressources', error);

          alert('Une erreur est survenue lors de la récupération des ressources.');
        }

      )
    }

}
