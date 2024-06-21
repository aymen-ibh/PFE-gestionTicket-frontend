import { AfterViewInit, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Projet } from 'src/app/model/projet';
import { ProjetService } from 'src/app/services/projet.service';
import * as feather from 'feather-icons';
import { AuthService } from 'src/app/auth/auth.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ManagerService } from 'src/app/services/manager.service';
import { Manager } from 'src/app/model/manager';
import { ClientService } from 'src/app/services/client.service';
import { Client } from 'src/app/model/client';
import { error } from 'jquery';

@Component({
  selector: 'app-projects-management',
  templateUrl: './projects-management.component.html',
  styleUrls: ['./projects-management.component.scss']
})
export class ProjectsManagementComponent implements OnInit, AfterViewInit {

  filterForm!: FormGroup;
  listProjects: Projet[] = [];
  project!: Projet;
  selectedProject!: Projet;
  listManagers!: Manager[];
  listClients!: Client[];
  filterText: any;

  constructor(private projetService: ProjetService,
              private managerService: ManagerService,
              private clientService: ClientService,
              private router: Router,
              public authService: AuthService,
              private fbFilter: FormBuilder) {
                this.filterForm = this.fbFilter.group({
                  managerId: [null],
                  clientId: [null],
                  isActif: [null],
                  datedebutProjet: [null],
                  dateFinProjet: [null],
                  projetCreationDate: [null],
                  nomProjet: ['']
                });
               }

  ngAfterViewInit(): void {
    setTimeout(() => {
      feather.replace();
  }, 0);
  }

  ngOnInit(): void {
    this.getAllProjects();
    this.getMangersBySociety();
    this.getClientsBySociety();
  }

  public getAllProjects(){
    const idSociete = this.authService.getIdSociete()
    this.projetService.getAllProjects(Number(idSociete)).subscribe(
      data => {
        this.listProjects = data //.filter(p=>p.manager.userId==localStorage.getItem('userId'));
        console.log("liste des projets : ",this.listProjects);
      },
      error => {
        console.log("Une erreur est survenur lors de la récuperation des projets");
      }
    )
  }

  viewProjectOverview(idProjet: number, event: MouseEvent) {
    event.preventDefault();
    this.router.navigate(['/home/project-overview', idProjet]);
  }

  onFilter(){
    const criteria = this.filterForm.value;
    if (this.filterForm.valid){
    this.projetService.filterProject(criteria).subscribe(
      data => {
        this.listProjects = data;
        console.log("filtered projects : ",this.listProjects);
      },error => {
        console.log("Erreur lors du récupération des projets!!!", error);
      }
    )}

  }

  getMangersBySociety(){
    const idSociete: number = Number(this.authService.getIdSociete());
    this.managerService.getManagersBySociete(idSociete).subscribe(
      data => {
        this.listManagers = data;
        console.log("Liste managers : ",this.listManagers);
      },error => {
        console.log("Erreur lors de la récupération des managers!!!",error);
      }
    )
  }

  getClientsBySociety(){
    const idSociete: number = Number(this.authService.getIdSociete());
    this.clientService.getClientsBySociete(idSociete).subscribe(
      data => {
        this.listClients = data;
        console.log("list Clinets : ",this.listClients);
      },error => {
        console.log("Erreur lors de récupération des clients!!!",error);
      }
    )
  }


}
