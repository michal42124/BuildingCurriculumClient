import { Component } from '@angular/core';
import { TaskScheduling } from 'src/models/TaskScheduling';
import { TaskSchedulingService } from '../services/task-scheduling.service';
import { User } from 'src/models/User';
import { UserService } from '../services/user.service';
import { ActionService } from '../services/action.service';

@Component({
  selector: 'app-task-scheduling',
  templateUrl: './task-scheduling.component.html',
  styleUrls: ['./task-scheduling.component.css']
})
export class TaskSchedulingComponent {
  selectedDate!: Date;
  taskScheduling:TaskScheduling=new TaskScheduling(new Date(),0,0,0,0)
  taskScheduling1:TaskScheduling[]
  date: Date =new Date()
  allUsers:Array<User>
  selectedUsers:Array<User>
  // eventArr:TaskScheduling[]|undefined;

  constructor(public taskSchedulingService:TaskSchedulingService,public userService:UserService,
    public actionService:ActionService){



    // taskSchedulingService.getAllTaskScheduling().subscribe(succ => {

    //   this.taskScheduling = succ;

    //   console.log("event arr", this.taskScheduling)

    // });
  }

  ngOnInit(): void {
    if(this.userService.allUsers==null || this.userService.allUsers.length==0)
      this.userService.getUsersPerSchool(2).subscribe(
    data=>this.userService.allUsers=data
    )

  }

  showSelectedDate() {


  }
  add(){
    if(this.actionService.newAction!=null)
    this.taskSchedulingService.addScheduledTask(this.date,this.actionService.newAction.idAction,this.selectedUsers)
  .subscribe(d=>{
    alert("התזמון נשמר בהצלחה!")
  })
  }
  // select(){


  //    this.taskScheduling=new TaskScheduling(this.date,0,0,0,0)


  //   this.taskSchedulingService.addTaskScheduling(this.taskScheduling).subscribe(succ=>{


  //      })

  // }
}
