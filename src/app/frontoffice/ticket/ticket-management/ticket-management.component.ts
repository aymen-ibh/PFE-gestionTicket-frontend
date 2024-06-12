import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TicketService } from 'src/app/services/ticket.service';
import * as bootstrap from 'bootstrap';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { MessageHandle } from 'src/app/errors/message-handle';
import { CustomToastServiceService } from 'src/app/service/custom-toast-service.service';
import { Ticket } from 'src/app/model/ticket';
import { error } from 'jquery';
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { tick } from '@angular/core/testing';

@Component({
  selector: 'app-ticket-management',
  templateUrl: './ticket-management.component.html',
  styleUrls: ['./ticket-management.component.scss']
})
export class TicketManagementComponent implements OnInit {

  ticketsAffected!: Ticket[];
  ticketsToDo!: Ticket[];
  ticketsInProgress!: Ticket[];
  ticketsSuspended!: Ticket[];
  ticketsDone!: Ticket[];
  private modalRef!: NgbModalRef;
  ticketForm!: FormGroup;
  constructor(private ticketService: TicketService,
              private customToastService: CustomToastServiceService,
              private fb: FormBuilder,
              private route: ActivatedRoute,
              private router: Router) {
               }

  ngOnInit(): void {
    this.loadAllTickets();
    this.initForm();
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
    this.ticketService.updateTicket(idTicket, ticket).subscribe(
      resp => {
        console.log('Ticket updated successfully!');
      }, error => {
        console.log('Error has occured while updating', error);
      }
    )
  }

  viewTicketDetails(idTicket: number) {
    this.router.navigate(['/home/ticket-management', idTicket]);
  }

  loadAllTickets(){
    const idProjet = this.route.snapshot.paramMap.get('idProjet');
    this.ticketService.getTicketsByProjectAndEtat(Number(idProjet), 'AFFECTED').subscribe(
      data => {
        this.ticketsAffected = data;
      }, error => {
        console.log("Error while loading Affected tickets!!!");
      }
    );
    this.ticketService.getTicketsByProjectAndEtat(Number(idProjet), 'TO_DO').subscribe(
      data => {
        this.ticketsToDo = data;
      }, error => {
        console.log("Error while loading To_Do tickets", error);
      }
    );
    this.ticketService.getTicketsByProjectAndEtat(Number(idProjet), 'IN_PROGRESS').subscribe(
      data => {
        this.ticketsInProgress = data;
      }, error => {
        console.log("Error while loading IN_PROGRESS tickets", error);
      }
    );
    this.ticketService.getTicketsByProjectAndEtat(Number(idProjet), 'DONE').subscribe(
      data => {
        this.ticketsDone = data;
      }, error => {
        console.log("Error while loading DONE tickets", error);
      }
    );
    this.ticketService.getTicketsByProjectAndEtat(Number(idProjet), 'SUSPENDED').subscribe(
      data => {
        this.ticketsSuspended = data;
      }, error => {
        console.log("Error while loading Suspended tickets!!!", error);
      }
    );
  }

  initForm(){
    this.ticketForm = this.fb.group({
      nomTicket: ['',
        Validators.compose([
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(100),
      ]),
    ],
      descriptionTicket: ['',
        Validators.compose([
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(100),
      ]),
    ]
    })
  }

  onAddTicket(){
   // const idProjet = this.route.snapshot.paramMap.get('idProjet');
    // this.ticketService.addTicket(Number(idProjet), this.ticketForm.value).subscribe(
    //   reponse => {

    //     console.log("ticket succesfully added!");
    //     this.closeModal();
    //   },
    //   error => {
    //     console.log("Error while adding ticket!!!");
    //   }
    // )
    MessageHandle.handleSuccAddTicket(this.customToastService);

  }

  closeModal(): void{
    const modalElement = document.getElementById('creatertaskModal') as HTMLElement;
    const modalInstance = bootstrap.Modal.getInstance(modalElement);
    modalInstance?.hide();
    let backdrop = document.querySelector('.modal-backdrop');
    if (backdrop) {
       backdrop.remove();
    }
    document.body.classList.remove('modal-open');
  }

}
