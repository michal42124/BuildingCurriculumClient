import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { Address } from 'src/models/Address';
import { City } from 'src/models/City';
import { Street } from 'src/models/Street';

@Injectable({
  providedIn: 'root'
})
export class AddressService {

  constructor(public http:HttpClient) { }
  routeUrl=`${environment.baseUrl}/Address`;
  getAllAddress() {
    return this.http.get<Address[]>(this.routeUrl);
  }
  getAddressById(id: number) {
    return this.http.get<Address>(`${this.routeUrl}/${id}`);
  }
  addAddress(address: Address) {
    return this.http.post<Address>(this.routeUrl, address);
  }
  getCities(){
    return this.http.get<City[]>(`${this.routeUrl}/cities`)
  }
  getStreet(cityID:number){
    return this.http.get<Street[]>(`${this.routeUrl}/street/${cityID}`)
  }

  
  // addLocation(location: Location) {
  //   return this.http.post<Location>(this.routeUrl, location);
  // }
}
