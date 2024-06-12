import { Projet } from "./projet";

export class Ticket {
  idTicket!: number;
  nomTicket!: string;
  descriptionTicket!: string;
  etat!: any;
  ticketCreationDate!: Date;
  ticketUpdateDate!: Date;
  projet!: Projet;
  historiques!: any;
}
