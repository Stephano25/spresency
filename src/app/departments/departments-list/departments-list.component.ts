import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DepartmentsService } from '../departments.service';
import { Department } from '../department.interface';

@Component({
  selector: 'app-departments-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './departments-list.component.html',
})
export class DepartmentsListComponent implements OnInit {
  departments: Department[] = [];

  constructor(private service: DepartmentsService) {}

  ngOnInit(): void {
    this.loadDepartments();
  }

  loadDepartments(): void {
    this.service.getDepartments().subscribe(data => this.departments = data);
  }

  deleteDepartment(id?: string): void {
    if (!id) return;
    if (confirm('Voulez-vous vraiment supprimer ce département ?')) {
      this.service.deleteDepartment(id).subscribe(() => this.loadDepartments());
    }
  }
}
