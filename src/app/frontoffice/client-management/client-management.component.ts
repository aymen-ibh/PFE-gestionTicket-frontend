import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import * as bootstrap from 'bootstrap';
import { AuthService } from 'src/app/auth/auth.service';
import { Client } from 'src/app/model/client';
import { ClientFilterCriteria } from 'src/app/model/client-filter-criteria';
import { ClientService } from 'src/app/services/client.service';
import { ProjetService } from 'src/app/services/projet.service';

declare var $: any;
@Component({
  selector: 'app-client-management',
  templateUrl: './client-management.component.html',
  styleUrls: ['./client-management.component.scss']
})
export class ClientManagementComponent implements OnInit {

  filterForm!: FormGroup;
  listFilteredClients: Client[] = [];
  registrationForm!: FormGroup;
  listClients: Client[] = [];
  client!: Client;
  selectedClient: Client = new Client();
  isList:any=false;
  filterText: any;
  clientProjectCounts: { [key: number]: number } = {};
  constructor(private router: Router,
              private authService: AuthService,
              private clientService: ClientService,
              private projetService: ProjetService,
              private fb: FormBuilder,
              private fbFilter: FormBuilder) {
                this.filterForm = this.fbFilter.group({
                  firstName: [''],
                  lastName: [''],
                  username: [''],
                  email: [''],
                  birthDate: [null],
                  isActif: [null],
                  nomProjet: [null]
                })
               }

  ngOnInit(): void {
    this.getAllClients();
    this.initForm()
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
      role: ['CLIENT'],
      societe:[{idSociete:localStorage.getItem('idSociete')}]
    })
  }

  onRegister() {
    if (this.registrationForm.valid) {
      this.authService.registerCE(this.registrationForm.value).subscribe(
        response => {
            console.log("ajout d'un client avec succés!")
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
             this.getAllClients();
        },
        error => {
          console.log("Problème lors de l'ajout d'un client!",error);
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

  public getAllClients(){
    this.clientService.getClientsBySociete(localStorage.getItem('idSociete')).subscribe(
      data => {
        this.listClients = data;
        console.log("clients: ", this.listClients);
        this.countClientProjects();
      },
      error => {
        console.error('Erreur lors de la récupération des clients', error);
      }
    )
  }

  public voirDetails(idClient: number){
    this.clientService.getClient(idClient).subscribe(
      data => {
        this.selectedClient = data;
      },
      error => {
        console.error('Erreur lors de la récupération du client', error);
      }
    )
  }

  viewClientProfile(clientId: number) {
    this.router.navigate(['/home/client-profile', clientId]);
  }

  viewClientProjects(clientId: number){
    this.router.navigate(['client-projects',clientId]);
  }

  onFilter() {
    const criteria: ClientFilterCriteria = this.filterForm.value;
    this.clientService.filterClient(criteria).subscribe(
      response => {
        this.listClients = response;
        console.log("filteredList : ",this.listFilteredClients);
      },
      error => {
        console.error('Erreur lors de la récupération des clients', error);

        alert('Une erreur est survenue lors de la récupération des clients.');
      }

    )
  }

  countClientProjects(): void {
    this.listClients.forEach(client => {
      this.projetService.countClientProejcts(client.userId).subscribe(
        count => {
          console.log(`Count for manager ${client.userId}: ${count}`);
          this.clientProjectCounts[client.userId] = count;
        },
        error => {
          console.error('Error while loading project count for manager', error);
        }
      );
    });
  }

}
