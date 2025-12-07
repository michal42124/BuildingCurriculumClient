
import { Component, OnInit } from '@angular/core';
import { Location } from 'src/models/Location';
import { LocationService } from '../services/location.service';
import { error } from 'jquery';
import { Address } from 'src/models/Address';
import { City } from 'src/models/City';
import { Street } from 'src/models/Street';
import { AddressService } from '../services/address.service';

@Component({
  selector: 'app-location',
  templateUrl: './location.component.html',
  styleUrls: ['./location.component.css']
})
export class LocationComponent implements OnInit {

  cities: City[]
  streets: Street[]
  selectedCity: City
  selectedStreet: Street

  constructor(public locationService: LocationService, public addressSer: AddressService) { }

  ngOnInit() {
    this.locationService.newLocation = new Location(0, "", "", "", "", new Address(0, null, null, null, null, null, null, 1, null), 1);
    this.addressSer.getCities().subscribe(succ => {
      this.cities = succ;
      console.log("citie subscribe", this.cities);
    },
      err => {
        alert("error....")
      })
  }

  setStreets() {
    this.addressSer.getStreet(this.selectedCity.idCity).subscribe(succ => {
      this.streets = succ
      console.log("streets subscribe", this.streets);
    },
      err => {
        alert("error....")
      })
  }

  setAddress(){
    this.locationService.newLocation.address.cityID = this.selectedCity.idCity
    this.locationService.newLocation.address.streetID = this.selectedStreet.idStreet

  }

  // saveTheLocation() {
   
  //   console.log("loction Save", this.locationService.newLocation);
  //   this.locationService.addLocation(this.locationService.newLocation).subscribe(succ => {
  //     this.locationService.newLocation = succ
  //     alert("המיקום נוסף בהצלחה!!")
  //   },
  //     err => {
  //       alert("error....")
  //     });
  // }
}
