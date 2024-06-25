import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { error } from 'jquery';
import { Ticket } from 'src/app/model/ticket';
import { TicketService } from 'src/app/services/ticket.service';

@Component({
  selector: 'app-manager-tickets',
  templateUrl: './manager-tickets.component.html',
  styleUrls: ['./manager-tickets.component.scss']
})
export class ManagerTicketsComponent implements OnInit {

  managerTickets!: Ticket[];

  totalTickets: number = 0;
  pendingTickets: number = 0;
  doneTickets: number = 0;
  suspendedTickets: number = 0;

  constructor(private ticketService: TicketService,
              private route: ActivatedRoute){}

  ngOnInit(): void {
    this.loadManagerTickets();
  }

  loadManagerTickets(){
    const idManager = localStorage.getItem('userId');
    this.ticketService.getTicketsByManager(Number(idManager)).subscribe(
      data => {
        this.managerTickets = data;
        this.calculateTicketCounts();
      }, error => {
        console.log('Error while loading manager tickets!!!');
      }
    );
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

  calculateTicketCounts(): void {
    this.totalTickets = this.managerTickets.length;
    this.pendingTickets = this.managerTickets.filter(ticket => ticket.etat === 'PENDING').length;
    this.doneTickets = this.managerTickets.filter(ticket => ticket.etat === 'DONE').length;
    this.suspendedTickets = this.managerTickets.filter(ticket => ticket.etat === 'SUSPENDED').length;
  }


}
