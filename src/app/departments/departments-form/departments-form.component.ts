import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { DepartmentsService } from '../departments.service';
import { Department } from '../department.interface';

@Component({
  selector: 'app-departments-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './departments-form.component.html',
})
export class DepartmentsFormComponent implements OnInit {
  // S'assurer qu'il y a au moins un champ au départ
  department: Department = { nom: '', initiale: '', parcours: [''] }; 
  id?: string;

  constructor(
    private service: DepartmentsService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id') ?? undefined;
    if (this.id) {
      this.service.getDepartment(this.id).subscribe(dept => {
        this.department = {
          ...dept,
          // S'assurer qu'il y a toujours au moins un élément pour l'affichage du champ
          parcours: dept.parcours && dept.parcours.length > 0 ? dept.parcours : ['']
        };
      });
    }
  }

  addParcoursField(): void {
    this.department.parcours = this.department.parcours ?? [];
    this.department.parcours.push('');
  }

  removeParcoursField(index: number): void {
    // Permettre la suppression tant qu'il reste plus d'un champ
    if ((this.department.parcours?.length ?? 0) > 1) { 
      this.department.parcours.splice(index, 1);
    }
  }

  saveDepartment(): void {
    // Correction/Amélioration: Nettoyer les parcours vides ou contenant uniquement des espaces
    const departmentToSave: Department = {
        ...this.department,
        parcours: this.department.parcours.filter(p => p.trim() !== '')
    };

    if (this.id) {
      this.service.updateDepartment(this.id, departmentToSave)
        .subscribe(() => this.router.navigate(['/departments']));
    } else {
      this.service.addDepartment(departmentToSave)
        .subscribe(() => this.router.navigate(['/departments']));
    }
  }
}