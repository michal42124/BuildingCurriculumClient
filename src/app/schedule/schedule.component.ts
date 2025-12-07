import { Component, OnInit } from '@angular/core';
import { ROUTER_INITIALIZER } from '@angular/router';
import { SelectItem } from 'primeng/api';
import { BuildingCurriculum } from 'src/models/BuildingCurriculum';
import { BuildingCurriculumContents } from 'src/models/BuildingCurriculumContents';
import { BuildingCurriculumRestrictions } from 'src/models/BuildingCurriculumRestrictions';
import { BuildingCurriculumStudent } from 'src/models/BuildingCurriculumStudent';
import { Course } from 'src/models/Course';
import { DraftBuildingCurriculumStudent } from 'src/models/DraftBuildingCurriculumStudent';
import { ScheduleEvent } from 'src/models/ScheduleEvent';
import { BuildingCurriculumContentsService } from '../services/building-curriculum-contents.service';
import { BuildingCurriculumStudentService } from '../services/building-curriculum-student.service';
import { BuildingCurriculumService } from '../services/building-curriculum.service';
import { BuildingDraftBuildingCurriculumStudentService } from '../services/building-draft-building-curriculum-student.service';
import { CourseService } from '../services/course.service';
import { RestrictionsService } from '../services/restrictions.service';
import { GroupSemesterPerCourse } from 'src/models/GroupSemesterPerCourse';
import { GroupSemesterPerCourseService } from '../services/group-semester-per-course.service';

@Component({
  selector: 'app-schedule',
  templateUrl: './schedule.component.html',
  styleUrls: ['./schedule.component.css']
})
export class ScheduleComponent implements OnInit{
  ngOnInit() {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--text-color');
    const borderColor = documentStyle.getPropertyValue('--border-color');
    //const backgroundColor: document.documentElement.style.setProperty('--blue-500', '#ffffff')
    //documentStyle.setProperty('--border-color', '#000000');

    // const surfaceBorder = documentStyle.getPropertyValue('--surface-border');
    // const border=getComputedStyle('black') ;
    this.data1 = {
      datasets: [
        {
          data: [this.percent1, this.percent2],
          backgroundColor: [documentStyle.getPropertyValue('--blue-500'), documentStyle.getPropertyValue('--yellow-500'), documentStyle.getPropertyValue('--green-500')],
          hoverBackgroundColor: [documentStyle.getPropertyValue('--blue-400'), documentStyle.getPropertyValue('--yellow-400'), documentStyle.getPropertyValue('--green-400')],
          borderColor: 'black', // add black border
          borderWidth: 1
        }
      ]
    };
    this.data2 = {
      datasets: [
        {
          // data: [0, 250, 702],
          // backgroundColor: [documentStyle.getPropertyValue('--blue-500'), documentStyle.getPropertyValue('--yellow-500'), documentStyle.getPropertyValue('--green-500')],
          // hoverBackgroundColor: [documentStyle.getPropertyValue('--blue-400'), documentStyle.getPropertyValue('--yellow-400'), documentStyle.getPropertyValue('--green-400')],
          // borderColor: 'black', // add black border
          // borderWidth: 1
          data: [this.percent3, this.percent4],
          backgroundColor: [documentStyle.getPropertyValue('--blue-500'), documentStyle.getPropertyValue('--yellow-500'), documentStyle.getPropertyValue('--green-500')],
          hoverBackgroundColor: [documentStyle.getPropertyValue('--blue-400'), documentStyle.getPropertyValue('--yellow-400'), documentStyle.getPropertyValue('--green-400')],
          borderColor: 'black', // add black border
          borderWidth: 1
        }
      ]
    };
    this.data3 = {
      datasets: [
        {
          data: [1, 2, 0],
          backgroundColor: [documentStyle.getPropertyValue('--blue-500'), documentStyle.getPropertyValue('--yellow-500'), documentStyle.getPropertyValue('--green-500')],
          hoverBackgroundColor: [documentStyle.getPropertyValue('--blue-400'), documentStyle.getPropertyValue('--yellow-400'), documentStyle.getPropertyValue('--green-400')],
          borderColor: 'black', // add black border
          borderWidth: 1
        }
      ]
    };
    this.data4 = {
      datasets: [
        {
          borderColor: 'black', // add black border
          borderWidth: 1,
          data: [1, 0, 0],
          backgroundColor: [documentStyle.getPropertyValue('--blue-500'), documentStyle.getPropertyValue('--yellow-500'), documentStyle.getPropertyValue('--green-500')],
          // border:[documentStyle.getPropertyValue('--black-400'), documentStyle.getPropertyValue('--yellow-500'), documentStyle.getPropertyValue('--green-500')],
          hoverBackgroundColor: [documentStyle.getPropertyValue('--blue-400'), documentStyle.getPropertyValue('--yellow-400'), documentStyle.getPropertyValue('--green-400')],
          // surfaceBorder:[documentStyle.getPropertyValue('--black-0')], // add black border
          // borderColor: 'black', // add black border
          // borderWidth: 1
        }
      ]
    };

    this.optionsPie = {
      plugins: {
        legend: {
          labels: {
            usePointStyle: true,
            color: textColor,
            // border: surfaceBorder,

          }
        }
      }
    };
    //////
 this.lessons = [
  { name: 'תורה', code: 'tora', color: "gray" },
  { name: 'דינים', code: 'dinim', color: "pink" },
  { name: 'יהדות', code: 'yahdut', color: "red" },
  { name: 'השמעיני', code: 'hashmieni', color: "yellow" },
  { name: 'אנגלית', code: 'english', color: "aqua" },
  { name: 'מתמטיקה', code: 'math', color: "lightblue" },
];

this.schedule = [
  ["שעה ראשונה", new ScheduleEvent(1, "ללכ"), new ScheduleEvent(2, "עלל"), new ScheduleEvent(3, "כעל"), new ScheduleEvent(4, "עכ"), new ScheduleEvent(5, "עכלכ")],
  ["18:30-19:45", new ScheduleEvent(6, ""), new ScheduleEvent(7, ""), new ScheduleEvent(8, ""), new ScheduleEvent(9, ""), new ScheduleEvent(10, "")],
  ["19:45-20:30", new ScheduleEvent(11, ""), new ScheduleEvent(12, ""), new ScheduleEvent(13, ""), new ScheduleEvent(14, ""), new ScheduleEvent(15, "")],
  ["18:30-19:45", new ScheduleEvent(16, ""), new ScheduleEvent(17, ""), new ScheduleEvent(18, ""), new ScheduleEvent(19, ""), new ScheduleEvent(20, "")],
  ["19:45-20:30", new ScheduleEvent(21, ""), new ScheduleEvent(22, ""), new ScheduleEvent(23, ""), new ScheduleEvent(24, ""), new ScheduleEvent(25, "")],
  ["19:45-20:30", new ScheduleEvent(26, ""), new ScheduleEvent(27, ""), new ScheduleEvent(28, ""), new ScheduleEvent(29, ""), new ScheduleEvent(30, "")],
  ["שעה אחרונה", new ScheduleEvent(31, ""), new ScheduleEvent(32, ""), new ScheduleEvent(33, ""), new ScheduleEvent(34, ""), new ScheduleEvent(35, "")]
];

}

schedule:any[][]=[];
clicked = false;
lessons: any[] = [];
selectedCourse: Course | undefined = new Course();
visible: boolean = false;
iIndex: number = 0;
jIndex: number = 0;
placeholderValue: string = "";
color: string = "pink";
tooltipText: string = 'ש"ש,שעות,נ.ז,מחיר,מיקום,ציון מינמלי,שנתון,מתאריך,עד תאריך';
tooltipCondition: boolean = true;
help: any = false;
buildingCurriculumRestrictions: BuildingCurriculumRestrictions = new BuildingCurriculumRestrictions(1, 1, 1, true, 1, new Date(), new Date(), 1, 1, 1, 1);
buildingCurriculum: BuildingCurriculum = new BuildingCurriculum(0, null, null, null, null, null, null, null, null, null, null, null,null,[], [], [], [], [])
//  selectedTimeStart: Date;;
courseArr: Course[] = [];
sumHours: number = 0;
sumPrice: number = 0;
RestrictionsArr: BuildingCurriculumRestrictions[] = [];
coursesList: Course[] = [];
submit: boolean = true;
userId: any = 1;
buildingCurriculumId: any = 2;
buildingCurriculumContentsList: BuildingCurriculumContents[] = [];

/////pie
data1: any;
data2: any;
data3: any;
data4: any;
percent1: number = 1;
percent2: number = 0;
percent3: number = 2;
percent4: number = 0;
optionsPie: any;
groupSemestrPerCourseArr: GroupSemesterPerCourse[] = [];
//
constructor(public restrictionsService: RestrictionsService, public courseService: CourseService, public buildingCurriculumService: BuildingCurriculumService, public buildingCurriculumStudentService: BuildingCurriculumStudentService, public draftBuildingCurriculumStudentService: BuildingDraftBuildingCurriculumStudentService, public buildingCurriculumContentsService: BuildingCurriculumContentsService, public groupSemesterPerCourseService: GroupSemesterPerCourseService) {
  this.groupSemesterPerCourseService.getGroupSemesterPerCourse().subscribe(succ => {
    this.groupSemestrPerCourseArr = succ;
  });
  this.restrictionsService.getAllRestrictions().subscribe(succ => {
    this.RestrictionsArr = succ;
  });

  this.restrictionsService.getBuildingCurriculumById(1).subscribe(succ => {
    this.buildingCurriculumRestrictions = succ;
  });
  this.courseService.getAllCourses().subscribe(succ => {
    this.courseArr = succ;
  });
  this.fetchDataFromServer();

  this.buildingCurriculumService.getBuildingCurriculumById(this.buildingCurriculumId).subscribe(succ => {
    this.buildingCurriculum = succ;
  });
}
options: SelectItem[] = [];
flag: boolean = true;
fetchDataFromServer() {
  this.courseService.getAllCourses().subscribe(data => {
    this.coursesList = data;
  });

  this.checkContents();
}
contentsListID: number[] = [];
checkContents() {
  this.buildingCurriculumContentsService.getAllContents().subscribe(data => {
    this.buildingCurriculumContentsList = data;
    this.buildingCurriculumContentsList.forEach(c => {
      if (c.buildingCurriculumID === this.buildingCurriculumId)
        this.contentsListID.push(c.contentsNum == null ? 0 : c.contentsNum);
    });
  })
}
check(selectedCourse: any, course: Course) {
  let flag = false;
  for (const item of this.contentsListID) {
    if (course.BuildingCurriculumContentsID === item) {
      flag = true;
    }
  }
  if (flag == true) {
    return this.help = true;
  }
  else if (course.hours == null || this.buildingCurriculum.maxHours == null || course.cost == null || this.buildingCurriculum.maxPrice == null)
    return this.help = true;
  if (course.hours + this.sumHours < this.buildingCurriculum.maxHours)
    return this.help = false;
  else if (course.hours + this.sumHours > this.buildingCurriculum.maxHours)
    return this.help = true;
  if (course.cost + this.sumPrice < this.buildingCurriculum.maxPrice)
    return this.help = false;
  else if (course.cost + this.sumPrice > this.buildingCurriculum.maxPrice)
    return this.help = true;
  return this.help = false;





}
pricePie(sumprice: number){
  if (this.buildingCurriculum.maxPrice)
    this.percent1 = (sumprice / this.buildingCurriculum.maxPrice) * 360;
}

handleClick(i: number, j: number) {
  if (!this.schedule[i][j].isClicked)
    this.showDialog(i, j);
  this.schedule[i][j].isClicked = true;
}
showDialog(i: number, j: number) {
  this.schedule[i][j].showPdropDown = true;
  this.options = this.coursesList.map((item) => {
    return {
      label: item.name,
      value: item.name,
      disabled:this.check(item, item),
    };
  });
  this.iIndex = i;
  this.jIndex = j;
  // if (this.schedule[this.iIndex][this.jIndex].edit == true) {
  //   this.visible = true;
  //   return;
  // }
  // this.visible = true;
}
searchCourse(nameCourse ?: string) {
  return this.coursesList.find(c => c.name === nameCourse);
}
saveEvent() {
  this.schedule[this.iIndex][this.jIndex].showPdropDown = false;
  this.visible = false;
  this.schedule[this.iIndex][this.jIndex].event = this.selectedCourse?.name;
  this.selectedCourse = this.searchCourse(this.selectedCourse?.name);
  // this.schedule[this.iIndex][this.jIndex].color = this.selectedCourse?.color;
  this.schedule[this.iIndex][this.jIndex].trash = true;
  this.schedule[this.iIndex][this.jIndex].edit = true;
  this.selectedCourse?.hours === null || this.selectedCourse?.hours === undefined ? this.sumHours += 0 : this.sumHours += this.selectedCourse?.hours;
  this.selectedCourse?.cost === null || this.selectedCourse?.cost === undefined ? this.sumPrice += 0 : this.sumPrice += this.selectedCourse?.cost;
  this.pricePie(this.sumPrice);
  this.selectedCourse = new Course();

}
deleteEvent(i: number, j: number, event: Event) {
  this.schedule[i][j].isClicked = false;
  this.iIndex = i;
  this.jIndex = j;
  event.stopPropagation();
  let myCourse = this.searchCourse(this.schedule[this.iIndex][this.jIndex].event);
  myCourse?.hours === null || myCourse?.hours === undefined ? this.sumHours -= 0 : this.sumHours -= myCourse?.hours;
  myCourse?.cost === null || myCourse?.cost === undefined ? this.sumPrice -= 0 : this.sumPrice -= myCourse?.cost;
  this.pricePie(this.sumPrice);

  this.visible = false;
  this.schedule[this.iIndex][this.jIndex].event = "";
  this.schedule[this.iIndex][this.jIndex].color = "white";
  this.schedule[this.iIndex][this.jIndex].trash = false;
  this.schedule[this.iIndex][this.jIndex].edit = false;
}
edit(i: number, j: number) {
  this.schedule[i][j].isClicked = false;
  // this.visible = true;
  this.schedule[this.iIndex][this.jIndex].event = "";
  this.iIndex = i;
  this.jIndex = j;
  let myCourse = this.searchCourse(this.schedule[this.iIndex][this.jIndex].event);
  myCourse?.hours === null || myCourse?.hours === undefined ? this.sumHours -= 0 : this.sumHours -= myCourse?.hours;
  myCourse?.cost === null || myCourse?.cost === undefined ? this.sumPrice -= 0 : this.sumPrice -= myCourse?.cost;
  this.pricePie(this.sumPrice);

  this.schedule[this.iIndex][this.jIndex].edit = true;
}
isSubmit() {
  if (this.buildingCurriculum.maxHours == null || this.buildingCurriculum.minHours == null || this.buildingCurriculum.maxPrice == null || this.buildingCurriculum.minPrice)
    this.submit = true;
  else if (this.sumHours < this.buildingCurriculum.maxHours && this.sumHours > this.buildingCurriculum.minHours)
    this.submit = false;
  else if (this.sumPrice < this.buildingCurriculum.maxPrice && this.sumPrice > this.buildingCurriculum.maxPrice)
    this.submit = false;
  return this.submit;
}
buildingCurriculumStudent: BuildingCurriculumStudent = new BuildingCurriculumStudent();
saveChanges() {
  for (const row of this.schedule) {
    for (const cell of row) {
      if (cell != null) {
        let groupSemesterPerCourseID: any = this.coursesList.find(item => item.name === cell.event)?.idCourse;
        this.buildingCurriculumStudent = new BuildingCurriculumStudent(0, this.userId, this.buildingCurriculumId, groupSemesterPerCourseID)
        this.buildingCurriculumStudentService.addBuildingCurriculumStudent(this.buildingCurriculumStudent).subscribe(succ => {
        });;
      }
    }
  }
}
draftBuildingCurriculumStudent: DraftBuildingCurriculumStudent | null = null;
saveDraftChanges() {
  for (const row of this.schedule) {
    for (const cell of row) {
      if (cell instanceof ScheduleEvent && cell.event != '') {
        let groupSemesterPerCourseID = this.coursesList.find(item => item.name === cell.event)?.idCourse;
        this.draftBuildingCurriculumStudent = new DraftBuildingCurriculumStudent(0, this.userId, this.buildingCurriculumId, groupSemesterPerCourseID)
        this.draftBuildingCurriculumStudentService.addDraftBuildingCurriculumStudent(this.draftBuildingCurriculumStudent).subscribe(succ => {
        });;
      }
    }
  }
}
/////




}
