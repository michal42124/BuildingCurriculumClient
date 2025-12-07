import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EventsType } from 'src/models/EventsType';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EventsTypeService {

  constructor(public http: HttpClient) { }
  routeUrl = `${environment.baseUrl}/EventsType`;
  getAllEventTypes() {
    return this.http.get<EventsType[]>(this.routeUrl);
  }
  getEventsTypeById(id: number) {
    return this.http.get<EventsType>(`${this.routeUrl}/${id}`);
  }
  addEventsType(eventsType: EventsType) {
    return this.http.post<EventsType>(this.routeUrl, eventsType);
  }
  deleteEventsType(id: string) {
    return this.http.delete<EventsType>(`${this.routeUrl}/${id}`)
  }
}
