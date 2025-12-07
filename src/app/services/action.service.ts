import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { Action } from 'src/models/Action';

@Injectable({
  providedIn: 'root'
})
export class ActionService {

  routeUrl=`${environment.baseUrl}/Action`;
  newAction:Action
  constructor(public http:HttpClient) { }

  addAction(action:Action){
    return this.http.post<Action>(`${this.routeUrl}`,action)
  }

}
