import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/app/environments/environment';
import { AAAFlight } from 'src/models/AAAFlight';
import { AAAPackage } from 'src/models/AAAPackage';

@Injectable({
  providedIn: 'root'
})
export class AaaflightService {

  constructor(public http: HttpClient) { }
  routeUrl = `${environment.baseUrl}`


  getFlight() {
    return this.http.get<AAAFlight[]>(`${this.routeUrl}/AAAFlight/flight`)
  }

  getPackage() {
    return this.http.get<AAAPackage[]>(`${this.routeUrl}/AAAPackage/package`)
  }
  updateFlightOfPAckage(packages: AAAPackage[], flightId: number) {
    return this.http.put<AAAPackage[]>(`${this.routeUrl}/AAAPackage/${flightId}`, packages)
  }


}
