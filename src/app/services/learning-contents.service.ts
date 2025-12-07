import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { LearningContents } from 'src/models/LearningContents';

@Injectable({
  providedIn: 'root'
})
export class LearningContentsService {

  constructor(public http: HttpClient) { }
  routeUrl = `${environment.baseUrl}/LearningContents`;
  getAllLearningContents() {
    return this.http.get<LearningContents[]>(this.routeUrl);
  }
}
