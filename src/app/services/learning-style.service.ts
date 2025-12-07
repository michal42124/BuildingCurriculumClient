import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { LearningStyle } from 'src/models/LearningStyle';

@Injectable({
  providedIn: 'root'
})
export class LearningStyleService {

  constructor(public http: HttpClient) { }
  routeUrl = `${environment.baseUrl}/LearningStyle`;
  getAllLearningStyle() {
    return this.http.get<LearningStyle[]>(this.routeUrl);
  }
}
