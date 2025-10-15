import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { PresenceService } from './presence.service';

@Component({
  selector: 'app-presence-record',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './presence-record.component.html',
  styleUrls: ['./presence-record.component.css']
})
export class PresenceRecordComponent {
  participantId = '';
  method: 'fingerprint' | 'face' | 'barcode' = 'fingerprint';
  file?: File;
  message = '';

  constructor(private presenceService: PresenceService, private http: HttpClient) {}

  onFileSelected(event: any) {
    this.file = event.target.files[0];
  }

  recordPresence() {
    if (this.method === 'fingerprint') {
      this.http.post('http://localhost:4000/scan', {}).subscribe((res: any) => {
        this.savePresence(res.fingerprintHash);
      });
    } else if (this.method === 'face' && this.file) {
      const formData = new FormData();
      formData.append('face', this.file);
      this.http.post('http://localhost:5000/recognize', formData).subscribe((res: any) => {
        this.savePresence(res.faceId);
      });
    } else if (this.method === 'barcode' && this.file) {
      const formData = new FormData();
      formData.append('barcode', this.file);
      this.http.post('http://localhost:6000/scan', formData).subscribe((res: any) => {
        this.savePresence(res.barcode);
      });
    } else {
      this.message = 'Veuillez sélectionner une méthode et/ou un fichier';
    }
  }

  private savePresence(hashOrId: string) {
    const data = {
      participantId: this.participantId,
      method: this.method,
      timestamp: new Date()
    };
    
    this.presenceService.recordPresence(data).subscribe(() => {
      this.message = `Présence enregistrée avec ${this.method} ✅`;
    });
  }
}
