import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { User } from 'src/models/User';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  routeUrl=`${environment.baseUrl}/User`;
  allUsers:Array<User>=new Array<User>()
  constructor(public http:HttpClient) { }

  getUsersPerSchool(schoolId:number):Observable<Array<User>>{
    return this.http.get<Array<User>>(`${this.routeUrl}/?schoolId=${schoolId}`)
  }

}
