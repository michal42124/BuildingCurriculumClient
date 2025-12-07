import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import { TaskScheduling } from 'src/models/TaskScheduling';
import { UserService } from './user.service';
import { User } from 'src/models/User';
@Injectable({

  providedIn: 'root'

})

export class TaskSchedulingService {

  constructor(public http:HttpClient,public userService:UserService) { }

  routeUrl=`${environment.baseUrl}/TaskScheduling`;

  getAllTaskScheduling() {

    return this.http.get<TaskScheduling[]>(this.routeUrl);

  }

  getTaskSchedulingById(id: number) {

    return this.http.get<TaskScheduling>(`${this.routeUrl}/${id}`);

  }

  addScheduledTask(date:Date,actionId:number,listUsers:Array<User>) {

    return this.http.post<TaskScheduling>(`${this.routeUrl}/${actionId}/?date=${date.getTime()/1000}`, listUsers);

  }


}

