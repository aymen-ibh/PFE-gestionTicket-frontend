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

  constructor(private ticketService: TicketService,
              private route: ActivatedRoute){}

  ngOnInit(): void {
    this.loadManagerRessources();
  }

  loadManagerRessources(){
    const idManager = this.route.snapshot.paramMap.get('idManager');
    this.ticketService.getTicketsByManager(Number(idManager)).subscribe(
      data => {
        this.managerTickets = data;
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

}
