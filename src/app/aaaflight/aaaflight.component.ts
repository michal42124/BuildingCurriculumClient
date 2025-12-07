import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AAAFlight } from 'src/models/AAAFlight';
import { AaaflightService } from 'src/services/aaaflight.service';

@Component({
  selector: 'app-aaaflight',
  templateUrl: './aaaflight.component.html',
  styleUrls: ['./aaaflight.component.css']
})
export class AaaflightComponent implements OnInit {

  flights: AAAFlight[] = []

  constructor(public flightSer: AaaflightService, public route: Router) {


  }


  ngOnInit() {
    this.flightSer.getFlight().subscribe(suc => {
      this.flights = suc
    })
  }

  goToPackage(f: AAAFlight) {
    this.route.navigate(['/package', f.idFlight])
  }

}
