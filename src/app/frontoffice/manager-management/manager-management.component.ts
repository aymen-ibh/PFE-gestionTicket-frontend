import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import * as bootstrap from 'bootstrap';
import { error } from 'jquery';
import { count } from 'rxjs';
import { AuthService } from 'src/app/auth/auth.service';
import { Manager } from 'src/app/model/manager';
import { ManagerFilterCriteria } from 'src/app/model/manager-filter-criteria';
import { ClientService } from 'src/app/services/client.service';
import { ManagerService } from 'src/app/services/manager.service';
import { ProjetService } from 'src/app/services/projet.service';

@Component({
  selector: 'app-manager-management',
  templateUrl: './manager-management.component.html',
  styleUrls: ['./manager-management.component.scss']
})
export class ManagerManagementComponent implements OnInit {

  filterForm!: FormGroup;
  registrationForm!: FormGroup;
  listManagers: Manager[] = [];
  manager!: Manager;
  selectedManager: Manager = new Manager();
  isList:any=false;
  filterText: any;
  managerProjectCounts: { [key: number]: number } = {};

  constructor(private router: Router,
              private authService: AuthService,
              private managerService: ManagerService,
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
    this.getAllManagers();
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
      societe:[{idSociete:this.authService.getIdSociete()}],
      role: ['MANAGER']
    })
  }


  isVisible=true;

  onRegister() {
    if (this.registrationForm.valid) {
      this.isVisible=false;
      this.authService.registerCE(this.registrationForm.value).subscribe(
        response => {
            console.log("ajout d'un manager avec succés!")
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
             this.isVisible=true;
             location.reload();
             this.getAllManagers();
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

    public getAllManagers(){
      this.managerService.getManagersBySociete(localStorage.getItem('idSociete')).subscribe(
        data => {
          this.listManagers = data;
          console.log("managers: ", this.listManagers);
          this.countManagerProjects();
        },
        error => {
          console.error('Erreur lors de la récupération des cmanagers', error);
        }
      )
    }

    public voirDetails(idManager: number){
      this.managerService.getManager(idManager).subscribe(
        data => {
          this.selectedManager = data;
        },
        error => {
          console.error('Erreur lors de la récupération du manager', error);
        }
      )
    }

    viewManagerProfile(idManager: number) {
      this.router.navigate(['/home/employe-profile', idManager]);
    }

    viewManagerProjects(managerId: number){
      this.router.navigate(['home/manager-projects',managerId]);
    }

    onFilter() {
      const criteria: ManagerFilterCriteria = this.filterForm.value;
      this.managerService.filterManager(criteria).subscribe(
        response => {
          this.listManagers = response;
          console.log("filteredList : ",this.listManagers);
        },
        error => {
          console.error('Erreur lors de la récupération des managers', error);

          alert('Une erreur est survenue lors de la récupération des managers.');
        }

      )
    }

    countManagerProjects(): void {
      this.listManagers.forEach(manager => {
        this.projetService.countManagerProjects(manager.userId).subscribe(
          count => {
            console.log(`Count for manager ${manager.userId}: ${count}`);
            this.managerProjectCounts[manager.userId] = count;
          },
          error => {
            console.error('Error while loading project count for manager', error);
          }
        );
      });
    }

}
