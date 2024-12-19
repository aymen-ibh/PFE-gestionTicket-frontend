import { ChangeDetectorRef, Component, ElementRef, EventEmitter, HostListener, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import * as bootstrap from 'bootstrap';
import { error } from 'jquery';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/auth/auth.service';
import { MessageHandle } from 'src/app/errors/message-handle';
import { Ressource } from 'src/app/model/ressource';
import { Ticket } from 'src/app/model/ticket';
import { CustomToastServiceService } from 'src/app/service/custom-toast-service.service';
import { RessourceService } from 'src/app/services/ressource.service';
import { TicketService } from 'src/app/services/ticket.service';

@Component({
  selector: 'app-ticket-details',
  templateUrl: './ticket-details.component.html',
  styleUrls: ['./ticket-details.component.scss']
})
export class TicketDetailsComponent {

  @ViewChild('dropdownMenu') dropdownMenu!: ElementRef;
  isCollapsed = true;
  listRessources: any[] = [];
  ticket!: Ticket;
  private storage = localStorage;
  isAfected=false;
  assignMode: string = 'normal'; // Mode par défaut
  selectedIdRessource!: number;
  selectedResource: any = null; // Détails de la ressource sélectionnée
  userRole:string = '';
  budgetForm!: FormGroup;

  // Listes des ressources
  listAvailableRessources : any[] = [
    { idRessource: 1, firstName: 'John', lastName: 'Doe' },
    { idRessource: 2, firstName: 'Jane', lastName: 'Smith' },
  ];
  listMatchingRessources : any[] = [];

  constructor(private ticketService: TicketService,
              private authService: AuthService,
              private ressourceService: RessourceService,
              private route: ActivatedRoute,
              private cd: ChangeDetectorRef,
              private customToastService: CustomToastServiceService,
              private toastr: ToastrService,
              private fb: FormBuilder){

  }

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    const userrole = this.storage.getItem('role');
    console.log("role : ", userrole);
    this.loadTicketDetails();
    this.loadTicketRessources();
    this.loadAvailableRessources();
    this.userRole = this.authService.getRole();
    this.initForm();
    const ticketId = this.route.snapshot.paramMap.get('idTicket');
    this.fetchSuggestedResources(Number(ticketId));
    // Réinitialiser l'état après la fermeture de la modale
    const detailsModal = document.getElementById('detailsModal');
    detailsModal?.addEventListener('hidden.bs.modal', () => {
      this.selectedResource = null; // Réinitialise la ressource sélectionnée
    });
  }

  initForm(){
    this.budgetForm = this.fb.group({
      budget: ['', [Validators.required, Validators.min(0)]],
      currency: ['TND']
    });
  }

  showBudgetField(ticket: Ticket): boolean{
    return ticket.etat === 'ACCEPTED_MANAGER' && this.userRole === 'MANAGER';
  }

  @HostListener('document:click', ['$event'])
  clickout(event: Event) {
    if (this.dropdownMenu && !this.dropdownMenu.nativeElement.contains(event.target)) {
      this.isCollapsed = true;
    }
  }

  toggleDropdown(event: MouseEvent) {
    event.stopPropagation(); // Empêche l'événement de se propager et déclencher le HostListener
    this.isCollapsed = !this.isCollapsed;
  }

  closeDropdown(){
    this.isCollapsed = true;
  }

  listEtat:any[]=[];
  loadTicketDetails(){
    const idTicket = this.route.snapshot.paramMap.get('idTicket');
    const userRole = this.storage.getItem('role');
    this.ticketService.getTicketById(Number(idTicket)).subscribe(
      data => {
        this.ticket = data;
        switch(userRole?.toUpperCase()) {
          case 'CLIENT':
            switch(this.ticket.etat) {
              case 'PENDING':
                this.listEtat = [{label : 'Cancel', value: 'REJECTED_CLIENT'}];
                break;
              case 'ACCEPTED_MANAGER':
                this.listEtat = [
                  {label: 'ACCEPT', value: 'ACCEPTED_CLIENT'},
                  {label: 'Refuse', value: 'REJECTED_CLIENT'}
                ];
                break;
            }
            break;
          case 'MANAGER':
            switch(this.ticket.etat) {
              case 'PENDING':
                this.listEtat = [
                  {label: 'ACCEPT', value: 'ACCEPTED_MANAGER'},
                  {label: 'Refuse', value: 'REJECTED_MANAGER'}
                ];
                break;
              case 'ACCEPTED_CLIENT':
                this.listEtat = [
                  {label: 'Affecter', value: 'AFFECTED'}];
                break;
              case 'DONE':
                this.listEtat = [{label: 'Deliver', value: 'DELIVERED'}];
                break;
            }
            break;
          case 'RESSOURCE':
            if (this.ticket.etat === 'AFFECTED'){
              this.listEtat = [
                {label: 'To_Do', value: 'TO_DO'},
                {label: 'Suspended', value: 'SUSPENDED'},
              ];
            } else if (this.ticket.etat === 'TO_DO' || this.ticket.etat === 'SUSPENDED') {
              this.listEtat = [
                {label: 'In_Progress', value: 'IN_PROGRESS'},
                {label: 'Done', value: 'DONE'}
              ];
            } else if (this.ticket.etat === 'IN_PROGRESS'){
              this.listEtat = [
                {label: 'Done', value: 'DONE'}
              ];
            }
            break;
        }
      },
      error => {
        console.log("Error while loading ticket details");
      }
    )
  }

  selectedEtat: any  = null;
  onEtatChange() {
    this.ticket.etat = this.selectedEtat;
    console.log("selected etat: ", this.selectedEtat);
    if(this.selectedEtat == 'AFFECTED'){
      this.isAfected=true;
    }else{
      this.isAfected=false;
    }
  }

  onUpdateTicket(): void {
    const idTicket = this.route.snapshot.paramMap.get('idTicket');
    if (this.budgetForm && this.budgetForm.get('budget') && this.budgetForm.get('currency')){
      if (this.ticket.etat === 'ACCEPTED_MANAGER' || this.selectedEtat === 'ACCEPTED_MANAGER' && this.userRole === 'MANAGER'){
        const budgetValue = this.budgetForm.get('budget')?.value;
        const currencyValue = this.budgetForm.get('currency')?.value;
        console.log('Budget:', budgetValue, 'Currency:', currencyValue);

        this.ticket.budget = budgetValue;
        this.ticket.currency = currencyValue;
      }
    }

      this.ticketService.updateTicket(Number(idTicket), this.ticket).subscribe({
        next: (updatedTicket) => {
          console.log('Ticket mis à jour', updatedTicket);
          MessageHandle.handleSuccTicketsStatusChanged(this.customToastService);
        },
        error: (error) => {
          console.error('Error while updating ticket', error);
        }
      });
  }

  onAssignRessource(): void {
    const idTicket = this.route.snapshot.paramMap.get('idTicket');
    const idRessource = this.selectedIdRessource;
    this.ticketService.assignRessourceToTicket(Number(idTicket), idRessource).subscribe(
      response => {
        console.log('Ressource assigned successfully!');
        this.loadTicketRessources();
      },
      error => {
        console.log('Error occured while asigning ressource!!!', error);
      }
    );
    MessageHandle.handleSuccAssignRessource(this.customToastService);
  }

  onDeleteRessource(): void {
    const idTicket = this.route.snapshot.paramMap.get('idTicket');
    this.ticketService.unassignRessourceFromTicket(Number(idTicket)).subscribe(
      Response => {
        console.log('Ressource unassigned successfully!');
        this.ticket.etat = 'ACCEPTED_CLIENT';
        this.ticketService.updateTicket(Number(idTicket), this.ticket).subscribe({
          next: (updatedTicket) => {
            console.log('Ticket status updated to ACCEPTED_CLIENT', updatedTicket);
            this.loadTicketRessources();
            this.cd.detectChanges();
          },
          error: (error) => {
            console.log('Error while updating ticket status!!!');
          }
      });
      }, error => {
        console.log('Error occured while deleting ressource!!!', error);
      }
    )
  }

  loadTicketRessources() {
    const idTicket = this.route.snapshot.paramMap.get('idTicket');
    this.ressourceService.getRessourceByTicket(Number(idTicket)).subscribe(
      data => {
        this.listRessources = data;
        console.log('test Ressources: ', this.listRessources);
      }, error => {
        console.log('Error while loading ticket Ressources!!!', error);
      }
    )
  }

  loadAvailableRessources() {
    const idTicket = this.route.snapshot.paramMap.get('idTicket');
    const idSociete = this.storage.getItem('idSociete');
    this.ressourceService.getRessourceNotAssignedToTicketBySociete(Number(idSociete), Number(idTicket)).subscribe(
      data => {
        this.listAvailableRessources = data;
      }, error => {
        console.log('Error while loading ressources!!!', error);
      }
    )
  }

  // Récupérer les suggestions depuis le backend
  fetchSuggestedResources(ticketId :number): void {
    this.ticketService.getSuggestedRessources(ticketId).subscribe(
      (data) => {
        this.listMatchingRessources = data;
        console.log("valeur de ticketId : ",ticketId);
        console.log('Suggestions reçues:', data);
      },
      (error) => {
        console.error('Erreur lors de la récupération des suggestions', error);
        console.error('Statut HTTP:', error.status);
        console.error('Message:', error.message);
        console.error('Détails:', error.error);
      }
    );
  }

  onSelectResource(resourceId: number): void {
    this.selectedIdRessource = resourceId;
    console.log('Resource selected:', this.selectedIdRessource);
  }
   // Afficher les détails dans la modale
   showDetails(resource: any): void {
    this.selectedResource = resource;
    const detailsModal = new bootstrap.Modal(
      document.getElementById('detailsModal')!
    );
    detailsModal.show();
  }


}
