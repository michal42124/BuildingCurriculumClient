import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RestrictionType } from 'src/models/RestrictionType';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RestrictionTypeService {
   baseRouteUrl = `${environment.baseUrl}/Main/RestrictionType`
  constructor(public http: HttpClient) { }
  getRestrictions() {
    return this.http.get<RestrictionType[]>(`${this.baseRouteUrl}`);
  }
}
