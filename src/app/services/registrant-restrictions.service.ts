import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { RegistrantRestrictions } from 'src/models/RegistrantRestrictions';

@Injectable({
  providedIn: 'root'
})
export class RegistrantRestrictionsService {

  routeUrl = `${environment.baseUrl}/RegistrantRestrictions`;
  constructor(public http: HttpClient) { }

  addRegistrantRestrictions(registrantRestrictions: RegistrantRestrictions) {
    return this.http.post<RegistrantRestrictions>(this.routeUrl, registrantRestrictions);
  }
}
