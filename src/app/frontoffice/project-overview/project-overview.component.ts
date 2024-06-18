import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/auth/auth.service';
import { Projet } from 'src/app/model/projet';
import { ProjetService } from 'src/app/services/projet.service';

@Component({
  selector: 'app-project-overview',
  templateUrl: './project-overview.component.html',
  styleUrls: ['./project-overview.component.scss']
})
export class ProjectOverviewComponent implements OnInit {

  project!: Projet;

  constructor(private route: ActivatedRoute,
              private projectService: ProjetService,
              private router: Router,
              public authService: AuthService) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idProjet = +params.get('idProjet')!; // '+' convertit la chaîne en nombre
      this.loadProject(idProjet);
    });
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

  public viewTickets(idProjet: number, event: MouseEvent){
    event.preventDefault();
    this.router.navigateByUrl(`/home/${idProjet}/ticket-management`);

  }
  public viewAllProjectTickets(idProjet: number, event: MouseEvent){
    event.preventDefault();
    this.router.navigateByUrl(`/home/projectTickets/${idProjet}`);
  }

}
