import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/auth/auth.service';
import { Ticket } from 'src/app/model/ticket';
import { TicketService } from 'src/app/services/ticket.service';

@Component({
  selector: 'app-project-tickets-list',
  templateUrl: './project-tickets-list.component.html',
  styleUrls: ['./project-tickets-list.component.scss']
})
export class ProjectTicketsListComponent implements OnInit {

  projectTickets!:Ticket[]

  constructor(private ticketService: TicketService,
              private route: ActivatedRoute,
              private router: Router,
              public authService: AuthService
  ){}

  ngOnInit(): void {
    this.loadProjectTickets();
  }

  loadProjectTickets(){
    const idProjet = this.route.snapshot.paramMap.get('idProjet');
    this.ticketService.getTicketsByProject(Number(idProjet)).subscribe(
      data =>{
        this.projectTickets = data;
        console.log("project tivkets: ",this.projectTickets);
      }, error =>{
        console.log("Errol while loading tickets");
      }
    );
  }

  viewTicketDetails(idTicket: number) {
    this.router.navigate(['/home/ticket-management', idTicket]);
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'AFFECTED':
        return 'badge bg-secondary-subtle text-secondary text-uppercase';
      case 'TO_DO':
        return 'badge bg-info text-dark text-uppercase';
      case 'IN_PROGRESS':
        return 'badge bg-warning text-dark text-uppercase';
      case 'SUSPENDED':
        return 'badge bg-danger text-white text-uppercase';
      case 'DONE':
        return 'badge bg-success text-white text-uppercase';
      default:
        return 'badge bg-secondary-subtle text-secondary text-uppercase';
    }
  }

}
