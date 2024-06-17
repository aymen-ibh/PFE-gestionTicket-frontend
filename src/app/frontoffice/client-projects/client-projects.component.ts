import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/auth/auth.service';
import { Projet } from 'src/app/model/projet';
import { ProjetService } from 'src/app/services/projet.service';

@Component({
  selector: 'app-client-projects',
  templateUrl: './client-projects.component.html',
  styleUrls: ['./client-projects.component.scss']
})
export class ClientProjectsComponent implements OnInit {

  clientId!: number;
  listProjects: Projet[] = [];
  project!: Projet;
  selectedProject!: Projet;
  filterText: any;

  constructor(private projetService: ProjetService,
              private router: Router,
              private authService: AuthService,
              private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.clientId = +params.get('clientId')!;
      console.log("clientId : ",this.clientId);
    });
    this.getClientProjects();
  }

  public getClientProjects(){
    const idClient = this.clientId;
    this.projetService.getClientProjects(idClient).subscribe(
      data => {
        this.listProjects = data;
        console.log("liste des projets : ",this.listProjects);
      },
      error => {
        console.log("Une erreur est survenur lors de la récuperation des projets",error);
      }
    )
  }

  viewProjectOverview(idProjet: number, event: MouseEvent) {
    event.preventDefault();
    this.router.navigate(['/home/project-overview', idProjet]);
  }

}
