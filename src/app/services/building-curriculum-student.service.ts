import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BuildingCurriculumStudent } from 'src/models/BuildingCurriculumStudent';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BuildingCurriculumStudentService {

  constructor(public http: HttpClient) {
        
  }
  routeUrl = `${environment.baseUrl}/BuildingCurriculumStudent`;
  addBuildingCurriculumStudent(buildingCurriculumStudent: BuildingCurriculumStudent) {
      return this.http.post<BuildingCurriculumStudent>(this.routeUrl, buildingCurriculumStudent);
  }
  deleteBuildingCurriculumStudent(id: string) {
      return this.http.delete<BuildingCurriculumStudent>(`${this.routeUrl}/${id}`)
  }
  getAllBuildingCurriculumStudent() {
      return this.http.get<BuildingCurriculumStudent[]>(this.routeUrl);
  }
  getBuildingCurriculumStudentById(id: number) {
      return this.http.get<BuildingCurriculumStudent>(`${this.routeUrl}/${id}`);
  }
  // updateBuildingCurriculumy(buildingCurriculum: BuildingCurriculum) {
  //   return this.http.put<BuildingCurriculum>(`${this.routeUrl}/${buildingCurriculum.buildingCurriculumID}`, buildingCurriculumDay);
  // }
}
