import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import * as bootstrap from 'bootstrap';
import { error } from 'jquery';
import { MessageHandle } from 'src/app/errors/message-handle';
import { Ticket } from 'src/app/model/ticket';
import { CustomToastServiceService } from 'src/app/service/custom-toast-service.service';
import { TicketService } from 'src/app/services/ticket.service';

@Component({
  selector: 'app-client-tickets',
  templateUrl: './client-tickets.component.html',
  styleUrls: ['./client-tickets.component.scss']
})
export class ClientTicketsComponent implements OnInit {

  clientTickets!: Ticket[];
  ticketForm!: FormGroup;

  totalTickets: number = 0;
  pendingTickets: number = 0;
  doneTickets: number = 0;
  suspendedTickets: number = 0;

  constructor(private ticketService: TicketService,
              private route: ActivatedRoute,
              private fb: FormBuilder,
              private customtoastService: CustomToastServiceService
  ){}


  ngOnInit(): void {
    this.loadClientTickets();
    this.initForm();
  }

  loadClientTickets(){
    const idClient = localStorage.getItem('userId');
    this.ticketService.getTicketsByClient(Number(idClient)).subscribe(
      data =>{
        this.clientTickets = data;
        this.calculateTicketCounts();
      },error =>{
        console.log("Errolr while loading data!!");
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
    const idProjet = this.route.snapshot.paramMap.get('idProjet');
    this.ticketService.addTicket(Number(idProjet), this.ticketForm.value).subscribe(
      reponse => {

        console.log("ticket succesfully added!");
        this.closeModal();
      },
      error => {
        console.log("Error while adding ticket!!!");
      }
    )
   MessageHandle.handleSuccAddTicket(this.customtoastService);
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
    this.totalTickets = this.clientTickets.length;
    this.pendingTickets = this.clientTickets.filter(ticket => ticket.etat === 'PENDING').length;
    this.doneTickets = this.clientTickets.filter(ticket => ticket.etat === 'DONE').length;
    this.suspendedTickets = this.clientTickets.filter(ticket => ticket.etat === 'SUSPENDED').length;
  }


}
