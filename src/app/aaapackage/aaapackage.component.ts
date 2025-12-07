import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { event } from 'jquery';
import { AAAFlight } from 'src/models/AAAFlight';
import { AAAPackage } from 'src/models/AAAPackage';
import { AaaflightService } from 'src/services/aaaflight.service';

@Component({
  selector: 'app-aaapackage',
  templateUrl: './aaapackage.component.html',
  styleUrls: ['./aaapackage.component.css']
})
export class AaapackageComponent implements OnInit {

  flightId: number
  flight: AAAFlight = new AAAFlight(null, null, null, null)
  packages: AAAPackage[] = []
  selected: AAAPackage[] = []
  isAbleToSave: boolean = false
  selectedWeight: number = 0
  constructor(public route: ActivatedRoute, public flightSer: AaaflightService, public rt: Router) {


  }
  ngOnInit(): void {
    this.route.params.subscribe(p => {
      this.flightId = p['id']
    })

    this.flightSer.getFlight().subscribe(suc => {
      this.flight = suc.find(f => f.idFlight == this.flightId)
      console.log(this.flight);
    })

    this.flightSer.getPackage().subscribe(suc => {
      this.packages = suc.filter(p => p.flightID === null);
    })
  }
  packageSelected(p, event: any) {
    let index = this.selected.indexOf(p)
    if (index === -1) {
      if (p.weight + this.selectedWeight <= this.flight.maxWeight) {
        this.selected.push(p)
        this.selectedWeight += p.weight
      }
      else {
        alert("חרגת מהמשקל")
        event.target.checked = false

      }
    }
    else {
      this.selected.splice(index, 1)
      this.selectedWeight -= p.weight
    }

  }

  save() {
    if (this.selectedWeight > 0) {
      let updatePackage = this.selected.map(
        p => {
          return { ...p, flightID: this.flightId }
        })
      console.log(updatePackage);

      this.flightSer.updateFlightOfPAckage(this.selected, this.flightId).subscribe(suc => {
        alert("הטיסה עובדכנה בהצלחה")
        this.rt.navigate(['/flight'])
      })
    }
  }
}
