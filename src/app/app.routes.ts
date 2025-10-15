import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LoginComponent } from './auth/login/login.component';
import { ParticipantsListComponent } from './participants/participants-list/participants-list.component';
import { ParticipantsFormComponent } from './participants/participants-form/participants-form.component';
import { DepartmentsListComponent } from './departments/departments-list/departments-list.component';
import { DepartmentsFormComponent } from './departments/departments-form/departments-form.component';
import { PresenceRecordComponent } from './presence/presence-record.component';
import { PresenceListComponent } from './presence/presence-list.component';
import { AuthGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },

  {
    path: '',
    component: DashboardComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'participants', pathMatch: 'full' },
      { path: 'participants', component: ParticipantsListComponent },
      { path: 'participants/add', component: ParticipantsFormComponent },
      { path: 'participants/edit/:id', component: ParticipantsFormComponent },

      { path: 'departments', component: DepartmentsListComponent },
      { path: 'departments/add', component: DepartmentsFormComponent },
      { path: 'departments/edit/:id', component: DepartmentsFormComponent },

      // ✅ Routes pour la présence
      { path: 'presence', redirectTo: 'presence/record', pathMatch: 'full' },
      { path: 'presence/record', component: PresenceRecordComponent },
      { path: 'presence/list', component: PresenceListComponent },
    ],
  },

  // Redirection par défaut
  { path: '**', redirectTo: '' },
];
