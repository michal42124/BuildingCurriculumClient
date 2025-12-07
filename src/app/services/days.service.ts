import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { Days } from 'src/models/Days';

@Injectable({
  providedIn: 'root'
})
export class DaysService {

  constructor(public http: HttpClient) { }

  routeUrl = `${environment.baseUrl}/Days`;
  
  getAllDays() {
    return this.http.get<Days[]>(this.routeUrl);
  }
}
