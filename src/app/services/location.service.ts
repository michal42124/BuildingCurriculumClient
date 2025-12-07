import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { Location } from 'src/models/Location';
import { Address } from 'src/models/Address';

@Injectable({
  providedIn: 'root'
})
export class LocationService {

  constructor(public http:HttpClient) { }
  routeUrl = `${environment.baseUrl}/Location`;
  newLocation: Location;

  getAllLocation() {
    return this.http.get<Location[]>(this.routeUrl);
  }

  getLocationById(id: number) {
    return this.http.get<Location>(`${this.routeUrl}/${id}`);
  }

  addLocation(location: Location) {
    return this.http.post<Location>(this.routeUrl, location);
  }
  
}
