import { Competence } from "./competence";

export class CompetenceRessource {
  idCR?: number;
  competence!: Competence| null;
  niveauMaitrise?: string; // Exemple : "Débutant", "Intermédiaire", "Expert"
  statutValidation!: string;
  ressourceDetails?: {
    firstName: string;
    lastName: string;
  };
}
