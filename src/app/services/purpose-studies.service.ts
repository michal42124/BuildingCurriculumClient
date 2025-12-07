import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { PurposeStudies } from 'src/models/PurposeStudies';

@Injectable({
  providedIn: 'root'
})
export class PurposeStudiesService {

  
  constructor(public http:HttpClient) { }
  routeUrl=`${environment.baseUrl}/PurposeStudies`;
  getAllPurposeStudies() {
    return this.http.get<PurposeStudies[]>(this.routeUrl);
  }
}