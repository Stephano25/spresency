import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { PresenceService } from './presence.service';
import type { Presence } from './presence.interface'; // ✅ utilise `import type` pour éviter TS1272

@Component({
  selector: 'app-presence-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './presence-list.component.html',
  styleUrls: ['./presence-list.component.css'],
  providers: [DatePipe],
})
export class PresenceListComponent implements OnInit {
  presences: Presence[] = [];
  loading = false;

  constructor(
    private presenceService: PresenceService,
    private datePipe: DatePipe
  ) {}

  ngOnInit(): void {
    this.loadPresences();
  }

  /** ✅ Charge les présences depuis le backend */
  loadPresences(): void {
    this.loading = true;
    this.presenceService.getPresences().subscribe({
      next: (data) => {
        this.presences = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('❌ Erreur chargement présences :', err);
        this.loading = false;
      },
    });
  }

  /** ✅ Formatte la date si besoin */
  formatDate(dateValue: string | Date | undefined): string {
    if (!dateValue) return '';
    const dateObj = dateValue instanceof Date ? dateValue : new Date(dateValue);
    return this.datePipe.transform(dateObj, 'short') ?? '';
  }
}
