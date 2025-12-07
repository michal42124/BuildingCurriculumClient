import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BuildingCurriculumTime } from 'src/models/BuildingCurriculumTime';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BuildingCurriculumTimeService {

  constructor(public http:HttpClient) { }
  routeUrl = `${environment.baseUrl}/Time`;
  getAllBuildingCurriculumTime() {
    return this.http.get<BuildingCurriculumTime[]>(this.routeUrl);
  }
  getBuildingCurriculumTimeById(id: number) {
    return this.http.get<BuildingCurriculumTime>(`${this.routeUrl}/${id}`);
  }
  addBuildingCurriculumTime(buildingCurriculumTime: BuildingCurriculumTime) {
    return this.http.post<BuildingCurriculumTime>(this.routeUrl, buildingCurriculumTime);
  }
  deleteBuildingCurriculumTime(id: string) {
    return this.http.delete<BuildingCurriculumTime>(`${this.routeUrl}/${id}`)
  }
  updateBuildingCurriculumTime(buildingCurriculumTime: BuildingCurriculumTime) {
    return this.http.put<BuildingCurriculumTime>(`${this.routeUrl}/${buildingCurriculumTime.buildingCurriculumID}`, buildingCurriculumTime);
  }
  getTimeByBuildingCurriculumId(buildingCurriculumId: number) {
    return this.http.get<BuildingCurriculumTime[]>(`${this.routeUrl}/GetTimeByBuildingCurriculumId/${buildingCurriculumId}`);
  }
}
