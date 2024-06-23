import { Client } from "./client";
import { Manager } from "./manager";

export class Projet {
  idProjet!: number;
  nomProjet!: string;
  descriptionProjet!: string;
  datedebutProjet!: Date;
  dateFinProjet!: Date;
  projetCreationDate!: Date;
  projetUpdateDate!: Date;
  isActif!: boolean;

  client!: Client;

  manager!: Manager;
  progressPercentage?: number;
}
