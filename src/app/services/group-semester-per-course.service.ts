import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GroupSemesterPerCourse } from 'src/models/GroupSemesterPerCourse';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class GroupSemesterPerCourseService {
  constructor(public http:HttpClient) { }
  routeUrl = `${environment.baseUrl}/GroupSemesterPerCourse`;
  getGroupSemesterPerCourse() {
    return this.http.get<GroupSemesterPerCourse[]>(this.routeUrl);
  }
  getGroupSemesterPerCourseById(id: number) {
    return this.http.get<GroupSemesterPerCourse>(`${this.routeUrl}/${id}`);
  }
  addGroupSemesterPerCourse(groupSemesterPerCourse: GroupSemesterPerCourse) {
    return this.http.post<GroupSemesterPerCourse>(this.routeUrl, groupSemesterPerCourse);
  }
  deleteGroupSemesterPerCourse(id: string) {
    return this.http.delete<GroupSemesterPerCourse>(`${this.routeUrl}/${id}`)
  }
  // updateMeetingTimes(meetingTimes: MeetingTimes) {
  //   return this.http.put<MeetingTimes>(`${this.routeUrl}/${meetingTimes.}`, meetingTimes);
  // }
}
