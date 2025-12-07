import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CourseRestrictions } from 'src/models/CourseRestrictions';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CourseRestrictionsService {
  constructor(public http:HttpClient) { }
  routeUrl = `${environment.baseUrl}/CourseRestriction`;
  getAllCourseRestrictions() {
    return this.http.get<CourseRestrictions[]>(this.routeUrl);
  }
  getCourseRestrictionsById(id: number) {
    return this.http.get<CourseRestrictions>(`${this.routeUrl}/${id}`);
  }
  addCourseRestrictions(courseRestrictions: CourseRestrictions) {
    return this.http.post<CourseRestrictions>(this.routeUrl, courseRestrictions);
  }
  // deleteCourseRestrictions(id: string) {
  //   return this.http.delete<CourseRestrictions>(`${this.routeUrl}/${id}`)
  // }
}
