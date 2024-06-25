import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { error } from 'jquery';
import { AuthService } from 'src/app/auth/auth.service';
import { Projet } from 'src/app/model/projet';
import { Ressource } from 'src/app/model/ressource';
import { ProjetService } from 'src/app/services/projet.service';
import { RessourceService } from 'src/app/services/ressource.service';

@Component({
  selector: 'app-project-overview',
  templateUrl: './project-overview.component.html',
  styleUrls: ['./project-overview.component.scss']
})
export class ProjectOverviewComponent implements OnInit {

  project!: Projet;
  listRessource!: Ressource[];

  constructor(private route: ActivatedRoute,
              private projectService: ProjetService,
              private ressourceService: RessourceService,
              private router: Router,
              public authService: AuthService) { }

  ngOnInit(): void {

      const idProjet = this.route.snapshot.paramMap.get('idProjet');
      this.loadProject(Number(idProjet));
      this.loadProjectRessources(Number(idProjet));

  }

  public loadProject(idProjet: number){
    this.projectService.getProject(idProjet).subscribe(
      data => {
        this.project = data;
      },
    error =>{
      console.log("Erreur lors de la récupération du projet");
    });
  }

  public loadProjectRessources(idProjet: number){
    this.ressourceService.getRessourcesByProjectId(idProjet).subscribe(
      data =>{
        this.listRessource = data;
      },error =>{
        console.log("Error while loading members!!");
      }
    );
  }

  public viewTickets(idProjet: number, event: MouseEvent){
    event.preventDefault();
    this.router.navigateByUrl(`/home/${idProjet}/ticket-management`);

  }
  public viewAllProjectTickets(idProjet: number, event: MouseEvent){
    event.preventDefault();
    this.router.navigateByUrl(`/home/projectTickets/${idProjet}`);
  }

}
