import { Projet } from "./projet";

export class Ticket {
  idTicket!: number;
  nomTicket!: string;
  descriptionTicket!: string;
  etat!: any;
  ticketCreationDate!: Date;
  ticketUpdateDate!: Date;
  budget!: number;
  currency!: string;
  projet!: Projet;
  historiques!: any;
}
