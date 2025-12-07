import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RegistrantCities } from 'src/models/RegistrantCities';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RegistrantCitiesService {

  
  routeUrl = `${environment.baseUrl}/RegistrantCities`;
  constructor(public http: HttpClient) { }

  addRegistrantCities(registrantCities: RegistrantCities[]) {
    return this.http.post<RegistrantCities[]>(this.routeUrl, registrantCities);
  }
}
