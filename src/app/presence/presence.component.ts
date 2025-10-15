import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PresenceService, Presence } from './presence.service';

@Component({
  selector: 'app-presence',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './presence.component.html',
  styleUrls: ['./presence.component.css']
})
export class PresenceComponent implements OnInit {
  presences: Presence[] = [];
  participantId: string = '';
  method: 'fingerprint' | 'face' | 'barcode' = 'fingerprint';
  scannedCode: string = '';

  constructor(private presenceService: PresenceService) {}

  ngOnInit(): void {
    this.loadPresences();
  }

  loadPresences() {
    this.presenceService.getPresences().subscribe(data => this.presences = data);
  }

  recordPresence() {
    if (!this.participantId && this.method !== 'barcode') {
      alert('Veuillez sélectionner un participant.');
      return;
    }

    const presence: Presence = {
      participantId: this.participantId || this.scannedCode,
      method: this.method,
      timestamp: new Date()
    };

    this.presenceService.recordPresence(presence).subscribe(() => {
      console.log('Présence enregistrée');
});

  }

  onScanBarcode(code: string) {
    this.scannedCode = code;
    this.recordPresence();
  }
}
