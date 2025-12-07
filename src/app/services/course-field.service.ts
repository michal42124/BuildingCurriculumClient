import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { CourseField } from 'src/models/CourseField';

@Injectable({
  providedIn: 'root'
})
export class CourseFieldService {
  // https://localhost:7276/api/Main/CourseField
  baseRouteUrl = `${environment.baseUrl}/Main/CourseField`
  constructor(public http: HttpClient) { }
  getCourses() {
    return this.http.get<CourseField[]>(`${this.baseRouteUrl}`);
  }
  
}
