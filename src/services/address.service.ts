import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/app/environments/environment';
import { City } from 'src/models/City';
import { Street } from 'src/models/Street';

@Injectable({
  providedIn: 'root'
}) 
export class AddressService {

  constructor(public http: HttpClient) { }
  routeUrl = `${environment.baseUrl}/Address`;

  getCities(){
    return this.http.get<City[]>(`${this.routeUrl}/cities`)
  }
  getStreet(cityID:number){
    return this.http.get<Street[]>(`${this.routeUrl}/street/${cityID}`)
  }
 
}
