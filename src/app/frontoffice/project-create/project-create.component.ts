import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/auth/auth.service';
import { Client } from 'src/app/model/client';
import { Projet } from 'src/app/model/projet';
import { ClientService } from 'src/app/services/client.service';
import { ProjetService } from 'src/app/services/projet.service';
import * as ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { ManagerService } from 'src/app/services/manager.service';
import { Manager } from 'src/app/model/manager';
import { MessageHandle } from 'src/app/errors/message-handle';
import { CustomToastServiceService } from 'src/app/service/custom-toast-service.service';
import { Router } from '@angular/router';
import { CustomValidators } from 'src/app/validators/custom-validators';

@Component({
  selector: 'app-project-create',
  templateUrl: './project-create.component.html',
  styleUrls: ['./project-create.component.scss']
})
export class ProjectCreateComponent implements OnInit {

  project: Projet = new Projet();
  listClients!: Client[];
  selectedClientId!: number;
  listManagers!: Manager[];
  storage!: Storage;
  projectForm: FormGroup;
  public Editor:any = ClassicEditor;

  constructor(private router: Router,
              private projetService: ProjetService,
              private fb: FormBuilder,
              private clientService: ClientService,
              private managerService: ManagerService,
              private authService: AuthService,
              private customToastService: CustomToastServiceService) {

                this.projectForm = this.fb.group({
                  nomProjet: [''],
                  descriptionProjet: [''],
                  datedebutProjet: [new Date()],
                  dateFinProjet: [new Date()],
                  isActif: null,
                  client: null,
                  manager: null,
                }, {validator: CustomValidators.dateLessThan('datedebutProjet', 'dateFinProjet') });
              }

  ngOnInit(): void {
    this.getClientsBySociete();
    this.getManagersBySociete();
  }


  getClientsBySociete(){
    const idSociete = this.authService.getIdSociete()
    this.clientService.getClientsBySociete(Number(idSociete)).subscribe(
      data => {
        this.listClients = data;
        console.log("liste des clients : ",this.listClients);
      },
      error =>{
        console.log("Une erreur est survenue lors de la récupération des clients");
      }
    )
  }

  getManagersBySociete(){
    const idSociete = this.authService.getIdSociete();
    this.managerService.getManagersBySociete(Number(idSociete)).subscribe(
      data => {
        this.listManagers = data;
        console.log("liste des managers : ",this.listManagers);
      },
      error => {
        console.log("Une erreur est survenue lors de la récupération des managers");
      }
    )
  }

  onCreate(){
    console.log(this.projectForm.value)
   /* this.collectData();
    this.project.idClient = this.selectedClientId
*/
    this.projetService.addProject(this.projectForm.value).subscribe(
      (response) =>{
        console.log("Projet ajouté avec succés!");
        this.router.navigateByUrl('/home/projectsManagement');
        MessageHandle.handleSuccAddProject(this.customToastService);
      },
      (error) =>{
        console.log("Erreur lors de l/'ajout du projet!!!");
      }
    )
  }

}
