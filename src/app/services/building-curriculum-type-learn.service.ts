import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BuildingCurriculumTypeLearn } from 'src/models/BuildingCurriculumTypeLearn';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BuildingCurriculumTypeLearnService {

  constructor(public http:HttpClient) { }
  routeUrl = `${environment.baseUrl}/BuildingCurriculumTypeLearn`;
  getAllTypeLearn() {
    return this.http.get<BuildingCurriculumTypeLearn[]>(this.routeUrl);
  }
  getTypeLearnById(id: number) {
    return this.http.get<BuildingCurriculumTypeLearn>(`${this.routeUrl}/${id}`);
  }
  addTypeLearn(buildingCurriculumTypeLearn: BuildingCurriculumTypeLearn) {
    return this.http.post<BuildingCurriculumTypeLearn>(this.routeUrl, buildingCurriculumTypeLearn);
  }
  deleteTypeLearn(id: string) {
    return this.http.delete<BuildingCurriculumTypeLearn>(`${this.routeUrl}/${id}`)
  }

  updateTypeLearn(buildingCurriculumTypeLearn: BuildingCurriculumTypeLearn) {
    return this.http.put<BuildingCurriculumTypeLearn>(`${this.routeUrl}/${buildingCurriculumTypeLearn.buildingCurriculumTypeLearnID}`, buildingCurriculumTypeLearn);
  }
}
