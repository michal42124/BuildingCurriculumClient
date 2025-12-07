import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EventsAndVacation } from 'src/models/EventsAndVacation';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EventsAndVacationService {

  constructor(public http: HttpClient) { }
  routeUrl = `${environment.baseUrl}/EventsAndVacations`;
  getAllEventsAndVacations() {
    return this.http.get<EventsAndVacation[]>(this.routeUrl);
  }
  getEventsAndVacationsById(id: number) {
    return this.http.get<EventsAndVacation>(`${this.routeUrl}/${id}`);
  }
  addEventsAndVacations(eventsAndVacations: EventsAndVacation) {
    return this.http.post<EventsAndVacation>(this.routeUrl, eventsAndVacations);
  }
  deleteEventsAndVacations(id: string) {
    return this.http.delete<EventsAndVacation>(`${this.routeUrl}/${id}`)
  }
}
