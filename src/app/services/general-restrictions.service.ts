import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GeneralRestrictions } from 'src/models/GeneralRestrictions'; 
import { environment } from '../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class GeneralRestrictionsService {

  constructor(public http:HttpClient) { }
  routeUrl = `${environment.baseUrl}/GeneralRestrictions`;
  getAllGeneralRestrictions() {
    return this.http.get<GeneralRestrictions[]>(this.routeUrl);
  }
  getGeneralRestrictionsById(id: number) {
    return this.http.get<GeneralRestrictions>(`${this.routeUrl}/${id}`);
  }
  addGeneralRestrictions(generalRestrictions: GeneralRestrictions) {
    return this.http.post<GeneralRestrictions>(this.routeUrl, generalRestrictions);
  }
  // deleteGeneralRestrictions(id: string) {
  //   return this.http.delete<GeneralRestrictions>(`${this.routeUrl}/${id}`)
  // }
}
