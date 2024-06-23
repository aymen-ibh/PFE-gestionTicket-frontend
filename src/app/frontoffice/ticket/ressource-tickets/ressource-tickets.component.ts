import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Ticket } from 'src/app/model/ticket';
import { TicketService } from 'src/app/services/ticket.service';

@Component({
  selector: 'app-ressource-tickets',
  templateUrl: './ressource-tickets.component.html',
  styleUrls: ['./ressource-tickets.component.scss']
})
export class RessourceTicketsComponent implements OnInit {
  ticketsAffected!: Ticket[];
  ticketsToDo!: Ticket[];
  ticketsInProgress!: Ticket[];
  ticketsSuspended!: Ticket[];
  ticketsDone!: Ticket[];
  constructor(private ticketService: TicketService,
              private route: ActivatedRoute,
              private router: Router){}

  ngOnInit(): void {
    this.loadRessourecTickets();
  }

  loadRessourecTickets(){
    const idRessource = this.route.snapshot.paramMap.get('idRessource');
    console.log('idRessource : ', idRessource);
    this.ticketService.getTicketsByRessourceAndEtat(Number(idRessource), 'AFFECTED').subscribe(
      data => {
        this.ticketsAffected = data;
        console.log('ticketsAffected: ', this.ticketsAffected);
      }, error => {
        console.log('Error while loading affected tickets!');
      }
    );
    this.ticketService.getTicketsByRessourceAndEtat(Number(idRessource), 'TO_DO').subscribe(
      data => {
        this.ticketsToDo = data;
      }, error => {
        console.log('Error while loading to do tickets!');
      }
    );
    this.ticketService.getTicketsByRessourceAndEtat(Number(idRessource), 'IN_PROGRESS').subscribe(
      data => {
        this.ticketsInProgress = data;
      }, error => {
        console.log('Error while loading Inprogress tickets!');
      }
    );
    this.ticketService.getTicketsByRessourceAndEtat(Number(idRessource), 'SUSPENDED').subscribe(
      data => {
        this.ticketsSuspended = data;
      }, error => {
        console.log('Error while loading Suspended tickets!');
      }
    );
    this.ticketService.getTicketsByRessourceAndEtat(Number(idRessource), 'DONE').subscribe(
      data => {
        this.ticketsDone = data;
      }, error => {
        console.log('Error while loading Done tickets!');
      }
    );
  }

  viewTicketDetails(idTicket: number) {
    this.router.navigate(['/home/ticket-management', idTicket]);
  }

  drop(event: CdkDragDrop<Ticket[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(event.previousContainer.data,
                        event.container.data,
                        event.previousIndex,
                        event.currentIndex);
                        const ticket = event.container.data[event.currentIndex];
                        if (event.container.id === 'toDoList') {
                          ticket.etat = 'TO_DO';
                        } else if(event.container.id === 'inProgressList') {
                          ticket.etat = 'IN_PROGRESS';
                        } else if(event.container.id === 'affectedList') {
                          ticket.etat = 'AFFECTED';
                        } else if(event.container.id === 'suspendedList') {
                          ticket.etat = 'SUSPENDED';
                        } else if(event.container.id === 'doneList') {
                          ticket.etat = 'DONE';
                        }
                        console.log('event.container.id : ', event.container.id)
                        this.updateTicketStatus(ticket.idTicket, ticket);
    }
    // Mettez à jour le serveur ou la base de données si nécessaire
  }

  updateTicketStatus(idTicket: number, ticket: Ticket) {
    idTicket = ticket.idTicket;
    console.log('Updating ticket:', ticket);
    this.ticketService.updateTicket(idTicket, ticket).subscribe(
      resp => {
        console.log('Ticket updated successfully!');
      }, error => {
        console.log('Error has occured while updating', error);
      }
    )
  }
}
