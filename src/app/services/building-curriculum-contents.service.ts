import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BuildingCurriculumContents } from 'src/models/BuildingCurriculumContents';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BuildingCurriculumContentsService {

  constructor(public http:HttpClient) { }
  routeUrl = `${environment.baseUrl}/BuildingCurriculumContents`;
  getAllContents() {
    return this.http.get<BuildingCurriculumContents[]>(this.routeUrl);
  }
  getContentsById(id: number) {
    return this.http.get<BuildingCurriculumContents>(`${this.routeUrl}/${id}`);
  }
  addContents(buildingCurriculumContents: BuildingCurriculumContents) {
    return this.http.post<BuildingCurriculumContents>(this.routeUrl, buildingCurriculumContents);
  }
  deleteContents(id: string) {
    return this.http.delete<BuildingCurriculumContents>(`${this.routeUrl}/${id}`)
  }
  // updateContents(buildingCurriculumContents: BuildingCurriculumContents) {
  //   return this.http.put<BuildingCurriculumContents>(`${this.routeUrl}/${buildingCurriculumContents.BuildingCurriculumContentsID}`, buildingCurriculumContents);
  // }
}
