import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Participant } from './participant.interface';

@Injectable({
  providedIn: 'root'
})
export class ParticipantsService {
  private apiUrl = 'http://localhost:3000/participants';

  constructor(private http: HttpClient) {}

  getParticipants(): Observable<Participant[]> {
    return this.http.get<Participant[]>(this.apiUrl);
  }

  getParticipant(id: string): Observable<Participant> {
    return this.http.get<Participant>(`${this.apiUrl}/${id}`);
  }

  addParticipant(p: Participant): Observable<Participant> {
    return this.http.post<Participant>(this.apiUrl, p);
  }

  updateParticipant(id: string, p: Participant): Observable<Participant> {
    return this.http.put<Participant>(`${this.apiUrl}/${id}`, p);
  }

  deleteParticipant(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
