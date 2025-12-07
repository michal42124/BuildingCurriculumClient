import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MeetingTimes } from 'src/models/MeetingTimes';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MeetingTimesService {

  constructor(public http:HttpClient) { }
  routeUrl = `${environment.baseUrl}/MeetingTimes`;
  getMeetingTimes() {
    return this.http.get<MeetingTimes[]>(this.routeUrl);
  }
  getMeetingTimesById(id: number) {
    return this.http.get<MeetingTimes>(`${this.routeUrl}/${id}`);
  }
  addMeetingTimes(meetingTimes: MeetingTimes) {
    return this.http.post<MeetingTimes>(this.routeUrl, meetingTimes);
  }
  deleteMeetingTimes(id: string) {
    return this.http.delete<MeetingTimes>(`${this.routeUrl}/${id}`)
  }
  // updateMeetingTimes(meetingTimes: MeetingTimes) {
  //   return this.http.put<MeetingTimes>(`${this.routeUrl}/${meetingTimes.}`, meetingTimes);
  // }
}
