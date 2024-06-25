import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import * as bootstrap from 'bootstrap';
import { AuthService } from 'src/app/auth/auth.service';
import { MessageHandle } from 'src/app/errors/message-handle';
import { Ticket } from 'src/app/model/ticket';
import { CustomToastServiceService } from 'src/app/service/custom-toast-service.service';
import { TicketService } from 'src/app/services/ticket.service';

@Component({
  selector: 'app-project-tickets-list',
  templateUrl: './project-tickets-list.component.html',
  styleUrls: ['./project-tickets-list.component.scss']
})
export class ProjectTicketsListComponent implements OnInit {

  projectTickets!:Ticket[]
  ticketForm!: FormGroup;

  totalTickets: number = 0;
  pendingTickets: number = 0;
  doneTickets: number = 0;
  suspendedTickets: number = 0;

  constructor(private ticketService: TicketService,
              private route: ActivatedRoute,
              private router: Router,
              private fb: FormBuilder,
              private customToastService: CustomToastServiceService,
              public authService: AuthService
  ){}

  ngOnInit(): void {
    this.loadProjectTickets();
    this.initForm();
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
        MessageHandle.handleSuccAddTicket(this.customToastService);
        this.loadProjectTickets();
        this.initForm();
      },
      error => {
        console.log("Error while adding ticket!!!");
      }
    )

 }
 closeModal(): void{
  const modalElement = document.getElementById('showModal') as HTMLElement;
  const modalInstance = bootstrap.Modal.getInstance(modalElement);
  modalInstance?.hide();
  let backdrop = document.querySelector('.modal-backdrop');
  if (backdrop) {
     backdrop.remove();
  }
  document.body.classList.remove('modal-open');
}

  loadProjectTickets(){
    const idProjet = this.route.snapshot.paramMap.get('idProjet');
    this.ticketService.getTicketsByProject(Number(idProjet)).subscribe(
      data =>{
        this.projectTickets = data;
        this.calculateTicketCounts();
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

  calculateTicketCounts(): void {
    this.totalTickets = this.projectTickets.length;
    this.pendingTickets = this.projectTickets.filter(ticket => ticket.etat === 'PENDING').length;
    this.doneTickets = this.projectTickets.filter(ticket => ticket.etat === 'DONE').length;
    this.suspendedTickets = this.projectTickets.filter(ticket => ticket.etat === 'SUSPENDED').length;
  }


}
