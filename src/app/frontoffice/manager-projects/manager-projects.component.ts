import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/auth/auth.service';
import { Projet } from 'src/app/model/projet';
import { Ticket } from 'src/app/model/ticket';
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
      console.log("managerId : ",this.managerId);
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


  calculateProgress(tickets: Ticket[]): number{
    const relevantstatuses = ['TO_DO', 'IN_PROGRESS', 'DONE'];
    const relevantTickets = tickets.filter(ticket =>relevantstatuses.includes(ticket.etat.toUpperCase()));
    const totalRelevantTickets = relevantTickets.length;
    const doneTickets = relevantTickets.filter(ticket => ticket.etat.toUpperCase() === 'DONE').length;
    console.log('Total Relevant Tickets:', totalRelevantTickets);
    console.log('Done Tickets:', doneTickets);
    return totalRelevantTickets > 0 ? (doneTickets / totalRelevantTickets) * 100 : 0;
  }
}
