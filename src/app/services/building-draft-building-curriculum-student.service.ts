import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DraftBuildingCurriculumStudent } from 'src/models/DraftBuildingCurriculumStudent';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BuildingDraftBuildingCurriculumStudentService {

  constructor(public http: HttpClient) {}
 
  routeUrl = `${environment.baseUrl}/DraftBuildingCurriculumStudent`;
  addDraftBuildingCurriculumStudent(draftBuildingCurriculumStudent: DraftBuildingCurriculumStudent) {
      return this.http.post<DraftBuildingCurriculumStudent>(this.routeUrl, draftBuildingCurriculumStudent);
  }
  deleteDraftBuildingCurriculumStudent(id: string) {
      return this.http.delete<DraftBuildingCurriculumStudent>(`${this.routeUrl}/${id}`)
  }
  getAllDraftBuildingCurriculumStudent() {
      return this.http.get<DraftBuildingCurriculumStudent[]>(this.routeUrl);
  }
  getDraftBuildingCurriculumStudentById(id: number) {
      return this.http.get<DraftBuildingCurriculumStudent>(`${this.routeUrl}/${id}`);
  }
  // updateBuildingCurriculumy(buildingCurriculum: BuildingCurriculum) {
  //   return this.http.put<BuildingCurriculum>(`${this.routeUrl}/${buildingCurriculum.buildingCurriculumID}`, buildingCurriculumDay);
  // }
}
