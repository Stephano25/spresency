import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Presence {
  id?: string;
  participantId: string;
  method: 'fingerprint' | 'face' | 'barcode';
  timestamp?: Date;
}

@Injectable({ providedIn: 'root' })
export class PresenceService {
  private apiUrl = 'http://localhost:3000/presence';

  constructor(private http: HttpClient) {}

  // ✅ Récupérer toutes les présences
  getPresences(): Observable<Presence[]> {
    return this.http.get<Presence[]>(this.apiUrl);
  }

  addPresence(presence: Presence): Observable<Presence> {
  return this.http.post<Presence>(this.apiUrl, presence);
  }

  // ✅ Enregistrer une présence (correspond à recordPresence)
  recordPresence(presence: Presence): Observable<Presence> {
    return this.http.post<Presence>(this.apiUrl, presence);
  }
}
