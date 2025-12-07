import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { BuildingCurriculumCourseTimes } from 'src/models/BuildingCurriculumCourseTimes';

@Injectable({
  providedIn: 'root'
})
export class BuildingCurriculumCourseTimesService {

  constructor(public http:HttpClient) { }
  routeUrl=`${environment.baseUrl}/BuildingCurriculumCourseTimes`;

  getCourseTimesByGroupSemesterId(groupSemesterId:number){
    return this.http.get<BuildingCurriculumCourseTimes[]>(`${this.routeUrl}/GetCourseTimesByGroupSemesterId/${groupSemesterId}`)
  }
  GetAllCourseTimesIncludeGroupSemester(buildingCurriculumId:number){
    return this.http.get<BuildingCurriculumCourseTimes[]>(`${this.routeUrl}/GetAllCourseTimesIncludeGroupSemester/${buildingCurriculumId}`)
  }
}
