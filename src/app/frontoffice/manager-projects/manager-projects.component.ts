import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/auth/auth.service';
import { Projet } from 'src/app/model/projet';
import { ProjetService } from 'src/app/services/projet.service';

@Component({
  selector: 'app-manager-projects',
  templateUrl: './manager-projects.component.html',
  styleUrls: ['./manager-projects.component.scss']
})
export class ManagerProjectsComponent implements OnInit {

  managerId!: number;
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
      this.managerId = +params.get('managerId')!;
      console.log("clientId : ",this.managerId);
    });
    this.getManagerProjects();
  }

  public getManagerProjects(){
    const idManager = this.managerId;
    this.projetService.getManagerProjects(idManager).subscribe(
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
