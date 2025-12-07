import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/app/environments/environment';
import { BuildingCurriculum } from 'src/models/BuildingCurriculum';
import { Observable } from 'rxjs';
import { BuildingCurriculumDay } from 'src/models/BuildingCurriculumDay';
import { BuildingCurriculumContents } from 'src/models/BuildingCurriculumContents';
import { BuildingCurriculumTime } from 'src/models/BuildingCurriculumTime';

@Injectable({
  providedIn: 'root'
})
export class BuildingCurriculumService {

  constructor(public http: HttpClient) { }
  routeUrl = `${environment.baseUrl}/BuildingCurriculum`;

  addBuildingCurriculum(buildingCurriculum: BuildingCurriculum): Observable<any> {
    return this.http.post<BuildingCurriculum>(this.routeUrl, buildingCurriculum)
  }
  ////בטיפס סקריפט באישור של הטופס הוא מגיע לכאן
  // addBuildingCurriculumDay(buildingCurriculumDay: BuildingCurriculumDay): Observable<any> {
  //   return this.http.post<object>(`${this.routeUrl}Day/?bcd=${buildingCurriculumDay}`, buildingCurriculumDay)
  // }
  // addBuildingCurriculumContents(buildingCurriculumContents: BuildingCurriculumContents): Observable<any> {
  //   return this.http.post<object>(`${this.routeUrl}Contents/?bcc=${buildingCurriculumContents}`, buildingCurriculumContents)
  // }
  // addBuildingCurriculumTime(buildingCurriculumTime: BuildingCurriculumTime): Observable<any> {
  //   return this.http.post<object>(`${this.routeUrl}Time/?bct=${buildingCurriculumTime}`, buildingCurriculumTime)
  // }
  
  getBuildingCurriculumById(id: number) {
    return this.http.get<BuildingCurriculum>(`${this.routeUrl}/${id}`);
  }
}
