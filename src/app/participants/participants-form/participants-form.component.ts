import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ParticipantsService } from '../participants.service';
import { Participant } from '../participant.interface';
import { DepartmentsService } from '../../departments/departments.service';
import { Department } from '../../departments/department.interface';

@Component({
  selector: 'app-participants-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './participants-form.component.html',
})
export class ParticipantsFormComponent implements OnInit {
  participant: Participant = {
    nom: '',
    prenom: '',
    departement: '',
    parcours: [], // Initialisation à un tableau vide pour la sélection
  };
  departments: Department[] = [];
  availableParcours: string[] = []; // Liste des parcours disponibles pour le département sélectionné
  id?: string;

  constructor(
    private participantsService: ParticipantsService,
    private departmentsService: DepartmentsService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // 1. Charger la liste des départements
    this.departmentsService.getDepartments().subscribe(deps => {
      this.departments = deps;
      
      // 2. Charger le participant si un ID est présent
      this.id = this.route.snapshot.paramMap.get('id') ?? undefined;
      if (this.id) {
        this.participantsService.getParticipant(this.id).subscribe(p => {
          this.participant = {
            ...p,
            parcours: p.parcours ?? []
          };
          this.updateAvailableParcours(); // Mise à jour après le chargement
        });
      }
    });
  }

  // Méthode clé : Met à jour la liste des parcours disponibles
  updateAvailableParcours(): void {
    const selectedDepartmentName = this.participant.departement;
    const selectedDepartment = this.departments.find(d => d.nom === selectedDepartmentName);
    
    // Mettre à jour la liste des parcours disponibles
    this.availableParcours = selectedDepartment?.parcours ?? [];

    // Réinitialiser / Filtrer les parcours du participant si le département est changé
    if (!selectedDepartmentName) {
        this.participant.parcours = [];
    } else {
        // Filtrer pour ne garder que les parcours qui existent toujours dans le nouveau département
        this.participant.parcours = this.participant.parcours.filter(p => 
            this.availableParcours.includes(p)
        );
    }
  }

  // Ces méthodes ne sont plus nécessaires avec le <select multiple>
  addParcoursField(): void { }
  removeParcoursField(index: number): void { }

  saveParticipant(): void {
    // Nettoyer les parcours avant l'envoi (si des sélections vides persistent)
    const participantToSave: Participant = {
        ...this.participant,
        parcours: this.participant.parcours.filter(p => p.trim() !== '')
    };

    if (this.id) {
      this.participantsService.updateParticipant(this.id, participantToSave)
        .subscribe(() => this.router.navigate(['/participants']));
    } else {
      this.participantsService.addParticipant(participantToSave)
        .subscribe(() => this.router.navigate(['/participants']));
    }
  }
}