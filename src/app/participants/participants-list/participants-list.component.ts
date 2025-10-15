import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ParticipantsService } from '../participants.service';
import { Participant } from '../participant.interface';

@Component({
  selector: 'app-participants-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './participants-list.component.html'
})
export class ParticipantsListComponent implements OnInit {
  participants: Participant[] = [];

  constructor(private service: ParticipantsService) {}

  ngOnInit(): void {
    this.loadParticipants();
  }

  loadParticipants(): void {
    this.service.getParticipants().subscribe(data => this.participants = data);
  }

  deleteParticipant(id?: string): void {
    if (!id) return;
    if (confirm('Voulez-vous vraiment supprimer ce participant ?')) {
      this.service.deleteParticipant(id).subscribe(() => this.loadParticipants());
    }
  }
}
