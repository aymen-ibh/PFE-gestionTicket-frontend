import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { User } from 'src/app/model/user';
import { UserServiceService } from 'src/app/services/user-service.service';
import { error } from 'jquery';
import { CompetenceRessource } from 'src/app/model/competence-ressource';
import { Competence } from 'src/app/model/competence';
import { CompetenceService } from 'src/app/services/competence.service';
import { Subject, debounceTime, switchMap } from 'rxjs';
import * as bootstrap from 'bootstrap';

function passwordMatchValidator(g: FormGroup) {
  return g.get('newPassword')!.value === g.get('confirmPassword')!.value
    ? null : {'mismatch': true};
}

@Component({
  selector: 'app-profile-settings',
  templateUrl: './profile-settings.component.html',
  styleUrls: ['./profile-settings.component.scss']
})
export class ProfileSettingsComponent implements OnInit {

  passwordForm!: FormGroup;
  user!: User;

  //skills partition
  competence: CompetenceRessource = {
    competence: null, // Objet Competence
    niveauMaitrise: '',        // Niveau sélectionné
    statutValidation: ''
  };
  competences: CompetenceRessource[] = [];
  competenceId!: any;
  competencesList: CompetenceRessource[] = []; // Liste des compétences disponibles
  ressourceId!: any; // ID de la ressource connectée
  niveau: any;
  selectedCompetence: any = null; // Variable pour stocker la compétence sélectionnée
  selectedCompetenceId!: number; // Stocke l'ID de la compétence à supprimer
  //pour l'autocompletion:
  competenceToConfirm: string = ''; // Nom de la compétence à confirmer
  query: string = ""; // Texte saisi par l'utilisateur
  filteredCompetences: Competence[] = []; // Suggestions de compétences
  isDropdownOpen: boolean = false; // État du panneau déroulant
  isLoading: boolean = false; // pour l'ajout d'un spinner (loading...)
  searchTerms = new Subject<string>(); // Flux pour gérer la saisie utilisateur
  isSelectionMade: boolean = false;

  constructor(private fb: FormBuilder, private authService: AuthService,
              private userService: UserServiceService,
              private competenceService: CompetenceService,
              private cd: ChangeDetectorRef
  ) {
    this.passwordForm = this.fb.group({
      currentPassword: ['', [Validators.required]],
      newPassword: ['', [Validators.required, Validators.minLength(5)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(5)]]
    }, {validator: passwordMatchValidator});
   }

  ngOnInit(): void {
    this.getUser();
    this.loadRessourceCompetences();

    // configuration de l'autocompletion
    /*this.searchTerms.pipe(
      debounceTime(300),
      switchMap((term: string) => {
        console.log('Term recherché :', term);
        return this.competenceService.searchCompetences(term);
      })
    ).subscribe(
      (data) => {
        this.filteredCompetences = data;
        setTimeout(() => {
          this.cd.detectChanges(); // Force la détection des changements
        }, 0);
        console.log('Suggestions reçues :', this.filteredCompetences);
      },
      (error) => {
        console.error('Erreur lors de la recherche de compétences', error);
      }
    ); */
  }

  getUser(){
    const idUser = localStorage.getItem('userId');
    const role = this.authService.getRole();
    this.userService.getUser(Number(idUser), role).subscribe(
      data =>{
        this.user = data;
      }, error => {
        console.log("User not found!!");
      }
    );
  }

  public onSubmit(){
    if (this.passwordForm.valid){
      const userId = this.authService.getUserId();
      this.authService.changeMyPassword(Number(userId), this.passwordForm.value).subscribe(
        response => {
          console.log("Mot de passe bien réinitialiser");
        },
        error => {
          console.log("Une erreur s'est produite lors de la réinitialisation du mot de passe!!!",error);
        }
      )
    }
  }

  photo: any;
  recuperPhotoColis(fileInput: any): void {
    const file = fileInput.target.files[0];
    const fileReader = new FileReader();
    fileReader.readAsDataURL(file);
    fileReader.onload = (e: any) => {
      if (fileReader.result) {
        const base64Photo = (fileReader.result as string); // Retirer le préfixe "data:image/jpeg;base64,"
        this.updatePhoto(base64Photo);
      } else {
        console.error('FileReader result is null');
      }
    };
  }

  updatePhoto(base64Photo: string): void {
    const userId  = localStorage.getItem('userId');
    this.userService.uploadProfilePhoto(Number(userId), base64Photo).subscribe(
      response => {
        console.log("Profile photo updated successfully!", response);
        this.user.photo = `${base64Photo}`;
      }, error => {
        console.log("Error while updated profile photo!!",error);
      }
    )
  }



   // Charger les compétences depuis le backend
   loadRessourceCompetences() {
    const idUser = localStorage.getItem('userId');
    this.competenceService.getCompetences(Number(idUser)).subscribe(
      (data) => {
        this.competencesList = data;
        console.log("Liste des competences ressource : ",this.competencesList);
      },
      (error) => {
        console.error('Erreur lors du chargement des compétences', error);
      }
    );
  }



  // Gérer la saisie utilisateur
  onCompetenceInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = input.value.trim();
    console.log('Valeur détectée :', value);
    this.query = value; // Met à jour la propriété "query"
    if (value) {
      this.competenceService.searchCompetences(value).subscribe(
        (data) => {
          this.filteredCompetences = data;
          console.log('Données reçues de l\'API filteredCompetences :', this.filteredCompetences);
          this.isDropdownOpen = true;
        },
        (error) => {
          console.error('Erreur lors de la recherche', error);
          this.isDropdownOpen = false;
        }
      );
    } else {
      this.filteredCompetences = [];
      this.isDropdownOpen = false;
    }
  }



  // Lorsqu'une compétence est sélectionnée
  onCompetenceSelectedOrEntered(nom: string): void {
    if (!nom || nom.trim() === '') {
      return; // pour ignorer les saisies vides
    }

    console.log('Compétence sélectionnée ou entrée :', nom);
    this.query = nom; // Met à jour le champ d'entrée
    this.isDropdownOpen = false; // Ferme la liste déroulante

    const existingCompetence = this.filteredCompetences.find(
      (comp) => comp.nom.toLowerCase() === nom.toLowerCase()
    );
    if (existingCompetence) {
      console.log(`Compétence existante sélectionnée : ${existingCompetence.nom}`);
      alert(`Compétence sélectionnée : ${existingCompetence.nom}`);
      this.competence.competence = existingCompetence; // Associe la compétence existante
    } else {
      console.log(`Compétence "${nom}" non existante, ouverture de la modale pour confirmation.`);
      this.competenceToConfirm = nom; // Stocke la compétence pour confirmation

      // Ouvre la modale Bootstrap
      const modalElement = document.getElementById('confirmModal');
      if (modalElement) {
        const modal = new bootstrap.Modal(modalElement);
        modal.show();
      }
    }
    this.isDropdownOpen = false; // fermer la liste
  }

  confirmAddition(): void {
    if (!this.competenceToConfirm || this.competenceToConfirm.trim() === '') {
      console.log('Aucune compétence à confirmer.');
      return;
    }

    console.log(`Tentative de création de la compétence : "${this.competenceToConfirm}"`);
    this.isLoading = true; // Indicateur de chargement

    this.competenceService.createCompetence({ nom: this.competenceToConfirm }).subscribe(
      (newCompetence) => {
        console.log(`Nouvelle compétence créée : ${newCompetence.nom}`);
        alert(`Nouvelle compétence créée : ${newCompetence.nom}`);
        this.filteredCompetences.push(newCompetence); // Met à jour la liste localement
        this.competence.competence = newCompetence; // Associe la nouvelle compétence

        // Ferme la modale après l'ajout
        const modalElement = document.getElementById('confirmModal');
        if (modalElement) {
          const modal = bootstrap.Modal.getInstance(modalElement);
          modal?.hide();
        }

        this.isLoading = false; // Arrête le chargement
      },
      (error) => {
        console.error('Erreur lors de la création de la compétence', error);
        alert('Erreur lors de la création de la compétence.');
        this.isLoading = false; // Arrête le chargement
      }
    );

  }

  // Gestion des saisies manuelles lors du blur
  handleInputBlur(): void {
    if (this.isSelectionMade) {
      this.isSelectionMade = false; // Réinitialise après un clic explicite
      return;
    }

    this.closeDropdown(); // Ferme la liste déroulante si aucun clic explicite
    if (this.query.trim() !== '') {
      this.onCompetenceSelectedOrEntered(this.query); // Traite la saisie actuelle
    }
  }
  onListItemClick(nom: string): void {
    this.isSelectionMade = true; // Indique qu'une sélection explicite a été effectuée
    this.onCompetenceSelectedOrEntered(nom); // Appelle la méthode principale
  }

  onAddSkill(){
      const ressourceId = this.authService.getUserId();
      this.competenceId = this.competence.competence?.idCompetence; // ID de la compétence sélectionnée
      this.niveau = this.competence.niveauMaitrise;

    this.competenceService.addCompetenceForResource(Number(ressourceId),this.competenceId,this.niveau).subscribe(
      (response) => {
        alert('Compétence ajoutée avec succès !');
        this.resetForm();
        this.loadRessourceCompetences();
      },
      (error) => {
        if (error.status === 400) {
          alert(error.error);
        }else{
          console.error(error);
          alert('Erreur lors de l\'ajout de la compétence.');
        }
      }
    );
  }

  // Ouvrir la modale de modification
  onEditCompetence(competence: any): void {
    this.selectedCompetence = { ...competence }; // Copie de la compétence pour modification
    const modalElement = document.getElementById('modifyModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }
  }

  onUpdateSkill(): void {
    console.log('Données envoyées :', this.selectedCompetence);
    if (!this.selectedCompetence) {
      alert('Aucune compétence sélectionnée pour modification.');
      return;
    }
    this.competenceService.updateCompetenceRessource(
      this.selectedCompetence.idCR,
      this.selectedCompetence.niveauMaitrise
    ).subscribe(
      (response) => {
        alert('Compétence mise à jour avec succès !');
        // Mettre à jour localement dans la liste
        const index = this.competencesList.findIndex(
          (c) => c.idCR === this.selectedCompetence.idCR
        );
        if (index !== -1) {
          this.competencesList[index] = { ...this.selectedCompetence };
        }

        // Fermer la modale
        const modalElement = document.getElementById('modifyModal');
        if (modalElement) {
          const modal = bootstrap.Modal.getInstance(modalElement);
          modal?.hide();
        }
      },
      (error) => {
        console.error('Erreur lors de la mise à jour :', error);
        alert('Erreur lors de la mise à jour de la compétence.');
      }
    );
  }

  openDeleteConfirmationModal(idCR: number): void {
    this.selectedCompetenceId = idCR; // Stocke l'ID de la compétence
    const modalElement = document.getElementById('confirmDeleteModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show(); // Affiche la modale
    }
  }

  confirmDelete(): void {
    if (this.selectedCompetenceId) {
      if (this.selectedCompetenceId) {
        this.competenceService.deleteCompetenceRessource(this.selectedCompetenceId).subscribe(
          () => {
            alert('Compétence ressource supprimée avec succès.');
            this.loadRessourceCompetences(); // pour Rafraîchir la liste

            // Fermer la modale après suppression
            const modalElement = document.getElementById('confirmDeleteModal');
            if (modalElement) {
              const modal = bootstrap.Modal.getInstance(modalElement);
              modal?.hide();
            }
          },
          (error) => {
            console.error('Erreur lors de la suppression de la compétence ressource :', error);
            alert('Erreur lors de la suppression de la compétence ressource.');
          }
        );
      }
    }
  }

  // Réinitialiser le formulaire
  resetForm() {
    this.competence = { competence: null, niveauMaitrise: '', statutValidation:'' };
    this.filteredCompetences = [];
  }

  closeDropdown(): void {
    setTimeout(() => {
      this.isDropdownOpen = false;
    }, 200); // Laisser le temps de sélectionner une option
  }

  openDropdown(): void {
    if (this.filteredCompetences.length > 0) {
      this.isDropdownOpen = true;
    }
  }



}
