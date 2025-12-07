import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { SelectItem } from 'primeng/api';
import { BuildingCurriculum } from 'src/models/BuildingCurriculum';
import { BuildingCurriculumContents } from 'src/models/BuildingCurriculumContents';
import { BuildingCurriculumRestrictions } from 'src/models/BuildingCurriculumRestrictions';
import { BuildingCurriculumStudent } from 'src/models/BuildingCurriculumStudent';
import { Course } from 'src/models/Course';
import { DraftBuildingCurriculumStudent } from 'src/models/DraftBuildingCurriculumStudent';
import { GroupSemesterPerCourse } from 'src/models/GroupSemesterPerCourse';
import { ScheduleEvent } from 'src/models/ScheduleEvent';
import { BuildingCurriculumContentsService } from '../services/building-curriculum-contents.service';
import { BuildingCurriculumStudentService } from '../services/building-curriculum-student.service';
import { BuildingCurriculumService } from '../services/building-curriculum.service';
import { BuildingDraftBuildingCurriculumStudentService } from '../services/building-draft-building-curriculum-student.service';
import { CourseService } from '../services/course.service';
import { GroupSemesterPerCourseService } from '../services/group-semester-per-course.service';
import { RestrictionsService } from '../services/restrictions.service';
import { BuildingCurriculumTypeLearnService } from '../services/building-curriculum-type-learn.service';
import { BuildingCurriculumTypeLearn } from 'src/models/BuildingCurriculumTypeLearn';
import { Renderer2 } from '@angular/core';
import { BuildingCurriculumTimeService } from '../services/building-curriculum-time.service';
import { BuildingCurriculumTime } from 'src/models/BuildingCurriculumTime';
import { BuildingCurriculumDay } from 'src/models/BuildingCurriculumDay';
import { BuildingCurriculumDayService } from '../services/building-curriculum-day.service';
import { forkJoin } from 'rxjs';
import { BuildingCurriculumCourseService } from '../services/building-curriculum-course.service';
import { BuildingCurriculumCourseTimesService } from '../services/building-curriculum-course-times.service';
import { BuildingCurriculumCourseTimes } from 'src/models/BuildingCurriculumCourseTimes';
@Component({
  selector: 'app-schedule-group',
  templateUrl: './schedule-group.component.html',
  styleUrls: ['./schedule-group.component.css']
})



export class ScheduleGroupComponent {

  ngOnInit() {
    //const backgroundColor: document.documentElement.style.setProperty('--blue-500', '#ffffff')
    //documentStyle.setProperty('--border-color', '#000000');

    // const surfaceBorder = documentStyle.getPropertyValue('--surface-border');
    // const border=getComputedStyle('black') ;

    this.lessons = [
      { name: 'תורה', code: 'tora', color: "gray" },
      { name: 'דינים', code: 'dinim', color: "pink" },
      { name: 'יהדות', code: 'yahdut', color: "red" },
      { name: 'השמעיני', code: 'hashmieni', color: "yellow" },
      { name: 'אנגלית', code: 'english', color: "aqua" },
      { name: 'מתמטיקה', code: 'math', color: "lightblue" },
    ];
    // this.updateData();

  }
  // schedule: any[][] = [
  // [new ScheduleEvent(1, ""), new ScheduleEvent(2, ""), new ScheduleEvent(3, ""), new ScheduleEvent(4, ""), new ScheduleEvent(5, "")],
  // [new ScheduleEvent(6, ""), new ScheduleEvent(7, ""), new ScheduleEvent(8, ""), new ScheduleEvent(9, ""), new ScheduleEvent(10, "")],
  // [new ScheduleEvent(11, ""), new ScheduleEvent(12, ""), new ScheduleEvent(13, ""), new ScheduleEvent(14, ""), new ScheduleEvent(15, "")],
  // [new ScheduleEvent(16, ""), new ScheduleEvent(17, ""), new ScheduleEvent(18, ""), new ScheduleEvent(19, ""), new ScheduleEvent(20, "")],
  // [new ScheduleEvent(21, ""), new ScheduleEvent(22, ""), new ScheduleEvent(23, ""), new ScheduleEvent(24, ""), new ScheduleEvent(25, "")],
  // [new ScheduleEvent(26, ""), new ScheduleEvent(27, ""), new ScheduleEvent(28, ""), new ScheduleEvent(29, ""), new ScheduleEvent(30, "")],
  // [new ScheduleEvent(31, ""), new ScheduleEvent(32, ""), new ScheduleEvent(33, ""), new ScheduleEvent(34, ""), new ScheduleEvent(35, "")]]
  colors: any = ["#18214C", "#E8E8E8", "green", "pink", "gray", "lightBlue"];
  indexContents: number = 0;
  indexTypesLearn: number = 0;
  arrContents: any = ["E8E8E8"];
  arrTypesLearn: any = ["E8E8E8"];
  clicked = false;
  lessons: any[] = [];
  selectedGroupSemesterPerCourse: GroupSemesterPerCourse = new GroupSemesterPerCourse(null, null, null, null, null, null, null, null, null, null, null, null, null);
  newSelectedGroupSemesterPerCourse: GroupSemesterPerCourse | undefined = new GroupSemesterPerCourse();
  visible: boolean = false;
  iIndex: number = 0;
  jIndex: number = 0;
  placeholderValue: string = "";
  color: string = "pink";
  tooltipText: string = "";
  tooltipCondition: boolean = true;
  help: any = false;
  buildingCurriculumRestrictions: BuildingCurriculumRestrictions = new BuildingCurriculumRestrictions(1, 1, 1, true, 1, new Date(), new Date(), 1, 1, 1, 1);
  buildingCurriculum: BuildingCurriculum = new BuildingCurriculum(0, null, null, null, null, null, null, null, null, null, null, null, null, [], [], [], [], [])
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
  groupSemesterPerCourseArr: GroupSemesterPerCourse[] = [];
  buildingCurriculumTypeLearnList: BuildingCurriculumTypeLearn[] = [];
  buildingcurriculumArr: BuildingCurriculum[] = [];
  TypesLearnListID: number[] = [];
  buildingcurriculumOptions: any[] = [];
  selectedBuildingCurriculum: BuildingCurriculum;
  dataPrice: any;
  dataTypeLearn: any;
  dataHours: any;
  dataContent: any;
  percentPrice: number = 0;
  percentHours: number = 0;
  percent3: number = 0;
  percent4: number = 0;
  optionsPie: any;
  dataContents: number[] = [360];
  dataTypesLearn: number[] = [360];

  countContents: number = 0;
  countTypesLearn: number = 0;
  buildingCurriculumTimesArr: BuildingCurriculumTime[] = [];
  buildingCurriculumDaysArr: BuildingCurriculumDay[] = [];
  scheduleTable: any[][];
  groupSemesterPerCourseList: GroupSemesterPerCourse[] = [];
  constructor(public buildingCurriculumCourseTimeService: BuildingCurriculumCourseTimesService, public buildingCurriculumCourseService: BuildingCurriculumCourseService, public buildingCurriculumTimeService: BuildingCurriculumTimeService, public buildingCurriculumDaysService: BuildingCurriculumDayService, private renderer: Renderer2, public buildingCurriculumTypeLearnService: BuildingCurriculumTypeLearnService, public restrictionsService: RestrictionsService, public courseService: CourseService, public buildingCurriculumService: BuildingCurriculumService, public buildingCurriculumStudentService: BuildingCurriculumStudentService, public draftBuildingCurriculumStudentService: BuildingDraftBuildingCurriculumStudentService, public buildingCurriculumContentsService: BuildingCurriculumContentsService, public groupSemesterPerCourseService: GroupSemesterPerCourseService) {

    this.getBuildingCurriculums();
  }
  openAccordionContent(event: Event) {
    event.stopImmediatePropagation();
  }
  initializeScheduleTable(): void {
    const numRows = this.buildingCurriculumTimesArr.length;
    const numCols = this.buildingCurriculumDaysArr.length;

    // Initialize scheduleTable with numRows and numCols
    // this.scheduleTable = Array(numRows).fill(null).map(() => Array(numCols).fill(null));
    this.scheduleTable = [];
    let id = 1;
    let index = 0;
    for (let i = 0; i < numRows; i++) {
      const row = [];
      for (let j = 0; j < numCols; j++) {
        if (j == 0) {
          row.push(this.buildingCurriculumTimesArr[index++])
        }
        row.push(new ScheduleEvent(id++, ""));
      }
      this.scheduleTable.push(row);
    }
    console.log("scheduleTable", this.scheduleTable)
  }
  getBuildingCurriculums() {
    console.log("hello getBuildingCurriculums")
    this.buildingCurriculumService.getAllBuildingCurriculum().subscribe(succ => {
      this.buildingcurriculumArr = succ;
      // this.buildingcurriculumOptions = this.buildingcurriculumArr.map(item => {
      //   return {
      //     name: item,
      //     code: item.buildingCurriculumID
      //   }
      // })
      console.log("buildingcurriculumOptions", this.buildingcurriculumOptions)
    })
  }
  getHours(timeString: string): string {
    return timeString.substring(0, 5)
  }
  getHoursForDateObj(dateTime: Date): string {
    const date = new Date(dateTime);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    return `${hours}:${minutes < 10 ? '0' + minutes : minutes}`;
  }
  options: any[] = [];
  flagHours: boolean = false;
  flagPrice: boolean = false;

  selectedBuildingCurriculumFunc() {
    console.log("selectedBuildingCurriculum*********", this.selectedBuildingCurriculum)
    forkJoin([
      this.buildingCurriculumTimeService.getTimeByBuildingCurriculumId(this.selectedBuildingCurriculum.buildingCurriculumID),
      this.buildingCurriculumDaysService.getDayByBuildingCurriculumId(this.selectedBuildingCurriculum.buildingCurriculumID)
    ]).subscribe(([times, days]) => {
      this.buildingCurriculumTimesArr = times;
      console.log("buildingCurriculumTimesArr", this.buildingCurriculumTimesArr)
      this.buildingCurriculumDaysArr = days;
      console.log("buildingCurriculumDaysArr", this.buildingCurriculumDaysArr)
      this.initializeScheduleTable();
      // this.getAllGroupSemesterPerCourse();
    });

  }
  getAllGroupSemesterPerCourse() {
    let i: number, j: number;
    this.buildingCurriculumCourseService.getGroupSemesterPerCourseByBuildingCurriculumId(this.selectedBuildingCurriculum.buildingCurriculumID).subscribe(succ => {
      this.groupSemesterPerCourseList = succ;
      let groupJoinCourseTimes = [];
      this.groupSemesterPerCourseList.forEach(course => {
        this.buildingCurriculumCourseTimeService.getCourseTimesByGroupSemesterId(course.idGroupSemesterPerCourse).subscribe(succ => {
          groupJoinCourseTimes.push(succ);
          console.log("succccccccccccccc", succ)
        })

      });
      console.log("groupJoinCourseTimes", groupJoinCourseTimes)
      let courseTimesList = []
      const filteredCourses = groupJoinCourseTimes
        .filter(courseTime => {
          console.log("1", courseTime.t_Days.dayName, " ", this.buildingCurriculumDaysArr[j - 1].t_Days.dayName)
          console.log("2", courseTime.startTime, " ", this.scheduleTable[i][0].startTime)
          console.log("3", courseTime.endTime, " ", this.scheduleTable[i][0].endTime)

          return courseTime.t_Days.dayName === this.buildingCurriculumDaysArr[j - 1].t_Days.dayName && courseTime.startTime == this.scheduleTable[i][0].startTime && courseTime.endTime == this.scheduleTable[i][0].endTime;
        });
      if (filteredCourses.length > 0) {
        // filteredCourses.forEach((item) => {
        //   console.log("&&&&&&&&&&&&", item)
        //   this.courseService.getCourseById(item.apP_GroupSemesterPerCourse.courseID).subscribe(succ => {
        //     item.apP_GroupSemesterPerCourse.apP_Course = succ;
        courseTimesList = filteredCourses;
        console.log("filteredCourses", filteredCourses)
        this.options = courseTimesList.map((item) => {
          console.log("item", item)
          console.log("item[0]", item)
          console.log("item.apP_GroupSemesterPerCourse.apP_Course", item.apP_GroupSemesterPerCourse.apP_Course)
          return {
            label: item.apP_GroupSemesterPerCourse.meetingName,
            value: item.apP_GroupSemesterPerCourse,
            disabled: this.check(item),
          };
        });
        console.log("options", this.options)
        // })
        // })
      }
    });
    console.log("groupSemesterPerCourseList", this.groupSemesterPerCourseList)
    // })
  }
  fetchDataFromServer() {
    this.groupSemesterPerCourseService.getGroupSemesterPerCourse().subscribe(succ => {
      this.groupSemesterPerCourseArr = succ;
    })
    this.checkContents();
    this.checkTypeLearn();

  }
  contentsListID: number[] = [];
  checkContents() {
    this.dataContents.pop();
    this.arrContents.pop();
    this.buildingCurriculumContentsService.getAllContents().subscribe(data => {
      this.buildingCurriculumContentsList = data;
      this.buildingCurriculumContentsList.forEach(c => {
        if (c.buildingCurriculumID === this.buildingCurriculumId)
          this.contentsListID.push(c.contentsNum == null ? 0 : c.contentsNum);
      });
      this.contentsListID = this.filterDuplicates(this.contentsListID);
      this.contentsListID.map(x => this.countContents = this.countContents + 1)
      this.contentsListID.map(x => {
        this.dataContents.push((360 / this.countContents));
        this.arrContents.push("white");
      })

    })
  }
  async returnCourse(courseId: number | null): Promise<Course> {
    return new Promise<Course>((resolve) => {
      this.courseService.getCourseById(courseId === null ? 0 : courseId).subscribe(succ => {
        resolve(succ);
      });
    });
  }
  getCourseByGroupsemesterPerCourse(courseId: number) {
    let myCourse = this.courseArr.find(c => c.idCourse === courseId);
    let course = myCourse === undefined ? new Course() : myCourse;
    return course;
  }
  selectedCoursePerGroup: Course = new Course();
  check(item) {
    console.log("item%%%%%%5", item)

    let groupSemesterPerCourse = item.apP_GroupSemesterPerCourse
    console.log("@@@@groupSemesterPerCourse", groupSemesterPerCourse)
    let courseId = groupSemesterPerCourse.courseID;
    // let course = await this.returnCourse(courseId);
    let course = item.apP_GroupSemesterPerCourse.apP_Course;
    console.log("course", course)
    // let flag = false;
    // for (const item of this.contentsListID) {
    //   if (course.BuildingCurriculumContentsID === item) {
    //     flag = true;
    //   }
    // }
    // if (flag == true) {
    //   return this.help = true;
    // }
    console.log("selectedBuildingCurriculum", this.selectedBuildingCurriculum)
    console.log("course.hours", course.hours)
    console.log("this.buildingCurriculum.maxHours", this.selectedBuildingCurriculum.maxHours)
    console.log("course.cost", course.cost)
    console.log("this.buildingCurriculum.maxPrice", this.selectedBuildingCurriculum.maxPrice)
    if (course) {
      this.tooltipText = ""
      this.flagHours = false
      this.flagPrice = false
      if (course.hours == null || this.selectedBuildingCurriculum.maxHours == null || course.cost == null || this.selectedBuildingCurriculum.maxPrice == null) {
        this.tooltipText = "אחד הערכים הוא null"
        return true;
      }
      // if (course.hours + this.sumHours < this.selectedBuildingCurriculum.maxHours)
      // {
      //   this.tooltipText = ""
      //   return false;
      // }
      if (course.hours + this.sumHours > this.selectedBuildingCurriculum.maxHours) {
        this.tooltipText += " מדי הרבה שעות"
        this.flagHours = true;
      }
      // if (course.cost + this.sumPrice < this.selectedBuildingCurriculum.maxPrice)
      // {
      //   this.tooltipText = ""
      //   return false;
      // }
      if (course.cost + this.sumPrice > this.selectedBuildingCurriculum.maxPrice) {
        this.tooltipText += " המחיר גבוה מדי"
        this.flagPrice = true;
      }
    }
    console.log(groupSemesterPerCourse.meetingName, this.tooltipText)
    if (this.flagHours == true || this.flagPrice == true) {
      return true
    }
    else {
      this.tooltipText = ""
      return false;
    }

  }

  getTooltip(item) {
    debugger
    // let groupSemesterPerCourse = item.apP_GroupSemesterPerCourse
    // let courseId = groupSemesterPerCourse.courseID;
    let course = item.value.apP_Course;
    if (course) {
      if (course.hours == null || this.selectedBuildingCurriculum.maxHours == null || course.cost == null || this.selectedBuildingCurriculum.maxPrice == null) {
        return this.tooltipText = "אחד הערכים הוא null"
      }
      if (course.hours + this.sumHours < this.selectedBuildingCurriculum.maxHours)
        return this.tooltipText = ""
      else if (course.hours + this.sumHours > this.selectedBuildingCurriculum.maxHours) {
        return this.tooltipText = "מדי הרבה שעות"
      }
      if (course.cost + this.sumPrice < this.selectedBuildingCurriculum.maxPrice)
        return this.tooltipText = ""
      else if (course.cost + this.sumPrice > this.selectedBuildingCurriculum.maxPrice) {
        return this.tooltipText = "המחיר גבוה מדי"
      }
    }
    return this.tooltipText; // Return tooltip text
  }
  handleClick(i: number, j: number) {
    console.log("hello handleClick")
    if (!this.scheduleTable[i][j].isClicked)
      this.showDialog(i, j);
    this.scheduleTable[i][j].isClicked = true;
  }
  groupJoinCourseTimesList: BuildingCurriculumCourseTimes[] = [];
  showDialog(i: number, j: number) {
    this.scheduleTable[i][j].showPdropDown = true;
    this.buildingCurriculumCourseTimeService.GetAllCourseTimesIncludeGroupSemester(this.selectedBuildingCurriculum.buildingCurriculumID).subscribe(succ => {
      this.groupJoinCourseTimesList = succ;
      console.log("groupJoinCourseTimesList", this.groupJoinCourseTimesList)
      let courseTimesList = []
      const filteredCourses = this.groupJoinCourseTimesList.filter(courseTime => {
        // console.log("1", courseTime.t_Days.dayName, " ", this.buildingCurriculumDaysArr[j - 1].t_Days.dayName)
        console.log("2", this.getHoursForDateObj(courseTime.startTime), " ", this.scheduleTable[i][0].startTime.substring(0, 5))
        console.log("3", this.getHoursForDateObj(courseTime.endTime), " ", this.scheduleTable[i][0].endTime.substring(0, 5))
        return courseTime.t_Days.dayName === this.buildingCurriculumDaysArr[j - 1].t_Days.dayName && this.getHoursForDateObj(courseTime.startTime) == this.scheduleTable[i][0].startTime.substring(0, 5) && this.getHoursForDateObj(courseTime.endTime) == this.scheduleTable[i][0].endTime.substring(0, 5);
      });
      console.log("filteredCourses", filteredCourses)

      if (filteredCourses.length > 0) {
        filteredCourses.forEach((item) => {
          console.log("&&&&&&&&&&&&", item)
          this.courseService.getCourseById(item.apP_GroupSemesterPerCourse.courseID).subscribe(succ => {
            item.apP_GroupSemesterPerCourse.apP_Course = succ;
            courseTimesList = filteredCourses;
            console.log("filteredCourses", filteredCourses)
            this.options = courseTimesList.map((item) => {
              console.log("item", item)
              console.log("item[0]", item)
              console.log("item.apP_GroupSemesterPerCourse.apP_Course", item.apP_GroupSemesterPerCourse.apP_Course)
              return {
                label: item.apP_GroupSemesterPerCourse.meetingName,
                value: item.apP_GroupSemesterPerCourse,
                disabled: this.check(item),
                // tooltip: this.getTooltip(item)
              };
            });
            // this.cdr.detectChanges();
            console.log("options", this.options)
          })
        })
      }
    })
    this.iIndex = i;
    this.jIndex = j;
  }
  showDialog1(i: number, j: number) {
    this.scheduleTable[i][j].showPdropDown = true;
    let courseTimesList = [];
    let arr = [];
    const observables = this.groupSemesterPerCourseList.map(course => {
      // return {
      // courseArr: this.buildingCurriculumCourseTimeService.getCourseTimesByGroupSemesterId(course.idGroupSemesterPerCourse),
      // courseId: course.courseID
      // }
      return this.buildingCurriculumCourseTimeService.getCourseTimesByGroupSemesterId(course.idGroupSemesterPerCourse)
    });

    forkJoin(observables).subscribe(
      (responses) => {
        console.log("observables", observables);
        responses.forEach((courseTimes, index) => {
          const filteredCourses = courseTimes.filter(courseTime => {
            console.log("1", courseTime.t_Days.dayName, " ", this.buildingCurriculumDaysArr[j - 1].t_Days.dayName)
            console.log("2", courseTime.startTime, " ", this.scheduleTable[i][0].startTime)
            console.log("3", courseTime.endTime, " ", this.scheduleTable[i][0].endTime)

            return courseTime.t_Days.dayName === this.buildingCurriculumDaysArr[j - 1].t_Days.dayName && courseTime.startTime == this.scheduleTable[i][0].startTime && courseTime.endTime == this.scheduleTable[i][0].endTime;
          });
          if (filteredCourses.length > 0) {
            filteredCourses.forEach((item) => {
              console.log("&&&&&&&&&&&&", item)
              this.courseService.getCourseById(item.apP_GroupSemesterPerCourse.courseID).subscribe(succ => {
                item.apP_GroupSemesterPerCourse.apP_Course = succ;
                courseTimesList = filteredCourses;
                console.log("filteredCourses", filteredCourses)
                this.options = courseTimesList.map((item) => {
                  console.log("item", item)
                  console.log("item[0]", item)
                  console.log("item.apP_GroupSemesterPerCourse.apP_Course", item.apP_GroupSemesterPerCourse.apP_Course)
                  return {
                    label: item.apP_GroupSemesterPerCourse.meetingName,
                    value: item.apP_GroupSemesterPerCourse,
                    disabled: this.check(item),
                  };
                });
                console.log("options", this.options)
              })
            })
          }
        });
        console.log('courseTimesList', courseTimesList);
      },
      error => {
        console.error('Error fetching course times:', error);
      }
    );

    this.iIndex = i;
    this.jIndex = j;

  }

  async getCourseTimesByGroupSemesterId(id: number): Promise<BuildingCurriculumCourseTimes[]> {
    const result = await this.buildingCurriculumCourseTimeService.getCourseTimesByGroupSemesterId(id).toPromise();
    return result;
  }

  searchCourse(nameCourse?: string) {
    return this.groupSemesterPerCourseArr.find(c => c.meetingName === nameCourse);
  }

  saveEvent() {
    debugger
    console.log("this.scheduleTable[this.iIndex][this.jIndex]", this.scheduleTable[this.iIndex][this.jIndex])
    this.scheduleTable[this.iIndex][this.jIndex].showPdropDown = false;
    this.visible = false;
    this.scheduleTable[this.iIndex][this.jIndex].event = this.selectedGroupSemesterPerCourse?.meetingName;
    // this.selectedGroupSemesterPerCourse = this.searchCourse(this.selectedGroupSemesterPerCourse?.meetingName === null ? "" : this.selectedGroupSemesterPerCourse?.meetingName);
    this.newSelectedGroupSemesterPerCourse = this.searchCourse(this.selectedGroupSemesterPerCourse?.meetingName === null ? "" : this.selectedGroupSemesterPerCourse?.meetingName);
    if (this.selectedGroupSemesterPerCourse !== undefined && this.newSelectedGroupSemesterPerCourse !== undefined)
      this.selectedGroupSemesterPerCourse = this.newSelectedGroupSemesterPerCourse;
    let id: number = this.selectedGroupSemesterPerCourse?.courseID === null || this.selectedGroupSemesterPerCourse?.courseID === undefined ? 0 : this.selectedGroupSemesterPerCourse?.courseID;
    // this.selectedCoursePerGroup = await this.returnCourse(id);
    this.selectedCoursePerGroup = this.selectedGroupSemesterPerCourse.apP_Course
    console.log("this.selectedGroupSemesterPerCourse?.course.color", this.selectedGroupSemesterPerCourse)
    this.scheduleTable[this.iIndex][this.jIndex].color = this.selectedGroupSemesterPerCourse?.apP_Course.color;
    this.scheduleTable[this.iIndex][this.jIndex].trash = true;
    this.scheduleTable[this.iIndex][this.jIndex].edit = true;
    this.selectedCoursePerGroup?.hours === null || this.selectedCoursePerGroup?.hours === undefined ? this.sumHours += 0 : this.sumHours += this.selectedCoursePerGroup?.hours;
    this.hoursPie(this.sumHours);
    debugger
    this.selectedCoursePerGroup?.cost === null || this.selectedCoursePerGroup?.cost === undefined ? this.sumPrice += 0 : this.sumPrice += this.selectedCoursePerGroup?.cost;
    this.pricePie(this.sumPrice);
    debugger
    // this.selectedCoursePerGroup = new Course();
    // this.selectedGroupSemesterPerCourse = new GroupSemesterPerCourse();
    this.contentsListID.map((x, index) => { if (x == this.selectedCoursePerGroup.BuildingCurriculumContentsID) this.indexContents = index })
    this.arrContents[this.indexContents] = this.colors[this.indexContents];
    this.TypesLearnListID.map((x, index) => { if (x == this.selectedCoursePerGroup.learningStyleID) this.indexTypesLearn = index })
    this.arrTypesLearn[this.indexTypesLearn] = this.colors[this.indexTypesLearn];
    this.options = null

  }
  deleteEvent(i: number, j: number, event: Event) {
    this.scheduleTable[i][j].isClicked = false;
    this.iIndex = i;
    this.jIndex = j;
    event.stopPropagation();
    let myGroup = this.searchCourse(this.scheduleTable[this.iIndex][this.jIndex].event);
    let id: number = myGroup?.courseID === null || myGroup?.courseID === undefined ? 0 : myGroup?.courseID;
    // let myCourse = await this.returnCourse(id);
    let myCourse = this.selectedGroupSemesterPerCourse.apP_Course
    console.log("my course", myCourse)
    myCourse?.hours === null || myCourse?.hours === undefined ? this.sumHours -= 0 : this.sumHours -= myCourse?.hours;
    this.hoursPie(this.sumHours);
    debugger
    myCourse?.cost === null || myCourse?.cost === undefined ? this.sumPrice -= 0 : this.sumPrice -= myCourse?.cost;
    this.pricePie(this.sumPrice);
    debugger
    this.visible = false;
    this.scheduleTable[this.iIndex][this.jIndex].event = "";
    this.scheduleTable[this.iIndex][this.jIndex].color = "white";
    this.scheduleTable[this.iIndex][this.jIndex].trash = false;
    this.scheduleTable[this.iIndex][this.jIndex].edit = false;
    this.deletePieContents(myCourse);
    this.deletePieTypesLearn(myCourse);
    this.selectedGroupSemesterPerCourse = null
  }
  deletePieContents(myCourse: Course) {
    let indexDelete: number = 0;
    this.contentsListID.map((x, index: number) => { x == myCourse.BuildingCurriculumContentsID ? indexDelete = index : null })
    this.arrContents[indexDelete] = "#E8E8E8";
  }
  deletePieTypesLearn(myCourse: Course) {
    let indexDelete: number = 0;
    this.TypesLearnListID.map((x, index: number) => { x == myCourse.learningStyleID ? indexDelete = index : null })
    this.arrTypesLearn[indexDelete] = "#E8E8E8";
  }
  edit(i: number, j: number) {
    this.scheduleTable[i][j].isClicked = false;
    // this.visible = true;
    this.scheduleTable[this.iIndex][this.jIndex].event = "";
    this.iIndex = i;
    this.jIndex = j;
    let myGroup = this.searchCourse(this.scheduleTable[this.iIndex][this.jIndex].event);

    let id: number = myGroup?.courseID === null || myGroup?.courseID === undefined ? 0 : myGroup?.courseID;
    // let myCourse = await this.returnCourse(id);
    let myCourse = this.selectedGroupSemesterPerCourse.apP_Course
    this.deletePieContents(myCourse);
    this.deletePieTypesLearn(myCourse);
    myCourse?.hours === null || myCourse?.hours === undefined ? this.sumHours -= 0 : this.sumHours -= myCourse?.hours;
    this.hoursPie(this.sumHours);
    myCourse?.cost === null || myCourse?.cost === undefined ? this.sumPrice -= 0 : this.sumPrice -= myCourse?.cost;
    this.pricePie(this.sumPrice);
    this.scheduleTable[this.iIndex][this.jIndex].edit = true;
    this.selectedGroupSemesterPerCourse = null;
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
    for (const row of this.scheduleTable) {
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
    for (const row of this.scheduleTable) {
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
  pricePie(sumprice: number) {
    debugger
    if (this.selectedBuildingCurriculum.minPrice)
      this.percentPrice = sumprice
    this.updateData();
  }
  filterDuplicates(arr: number[]): number[] {
    return arr.filter((value, index, self) => {
      return self.indexOf(value) === index;
    });
  }
  hoursPie(sumhours: number) {
    if (this.selectedBuildingCurriculum.minHours)
      this.percentHours = sumhours;
    // this.percentHours = (sumhours / this.selectedBuildingCurriculum.minHours) * 360;
    this.updateData();

  }
  checkTypeLearn() {
    this.dataTypesLearn.pop();

    this.arrTypesLearn.pop();
    this.buildingCurriculumTypeLearnService.getAllTypeLearn().subscribe(data => {
      this.buildingCurriculumTypeLearnList = data;

      this.buildingCurriculumTypeLearnList.forEach(t => {
        if (t.buildingCurriculumID === this.buildingCurriculumId)
          this.TypesLearnListID.push(t.buildingCurriculumTypeLearnID == null ? 0 : t.buildingCurriculumTypeLearnID)
      })
      this.TypesLearnListID = this.filterDuplicates(this.TypesLearnListID);
      this.TypesLearnListID.map(x => this.countTypesLearn = this.countTypesLearn + 1)
      this.TypesLearnListID.map(x => {
        this.dataTypesLearn.push((360 / this.countTypesLearn));
        this.arrTypesLearn.push("white");
      })
    })
  }

  updateData() {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--text-color');
    const borderColor = documentStyle.getPropertyValue('--border-color');
    this.dataPrice = {
      datasets: [
        {
          data: [this.percentPrice, this.selectedBuildingCurriculum.maxPrice - this.percentPrice],
          backgroundColor: ["#18214C", "#E8E8E8"],
          // hoverBackgroundColor: [documentStyle.getPropertyValue('--blue-400'), documentStyle.getPropertyValue('--yellow-400'), documentStyle.getPropertyValue('--green-400')],
          borderColor: 'black', // add black border
          borderWidth: 1
        }
      ]
    };
    this.dataTypeLearn = {
      datasets: [
        {
          // data: [0, 250, 702],
          // backgroundColor: [documentStyle.getPropertyValue('--blue-500'), documentStyle.getPropertyValue('--yellow-500'), documentStyle.getPropertyValue('--green-500')],
          // hoverBackgroundColor: [documentStyle.getPropertyValue('--blue-400'), documentStyle.getPropertyValue('--yellow-400'), documentStyle.getPropertyValue('--green-400')],
          // borderColor: 'black', // add black border
          // borderWidth: 1
          data: this.dataTypesLearn,
          backgroundColor: this.arrTypesLearn,
          // hoverBackgroundColor: [documentStyle.getPropertyValue('--blue-400'), documentStyle.getPropertyValue('--yellow-400'), documentStyle.getPropertyValue('--green-400')],
          borderColor: 'black', // add black border
          borderWidth: 1
        }
      ]
    };
    this.dataHours = {
      datasets: [
        {
          data: [this.percentHours, this.selectedBuildingCurriculum.maxHours - this.percentHours],
          backgroundColor: ["#18214C", "#E8E8E8"],
          //hoverBackgroundColor: [documentStyle.getPropertyValue('--blue-400'), documentStyle.getPropertyValue('--yellow-400'), documentStyle.getPropertyValue('--green-400')],
          borderColor: 'black', // add black border
          borderWidth: 1
        }
      ]
    };
    this.dataContent = {
      datasets: [
        {
          borderColor: 'black', // add black border
          borderWidth: 1,
          data: this.dataContents,
          backgroundColor: this.arrContents,
          //border:this.arr,
          //hoverBackgroundColor: [documentStyle.getPropertyValue('--blue-400'), documentStyle.getPropertyValue('--yellow-400'), documentStyle.getPropertyValue('--green-400')],
          // surfaceBorder:[documentStyle.getPropertyValue('--black-0')], // add black border
          // borderColor: 'black', // add black border
          // borderWidth: 1
        }
      ]
    };
    // this.dataPrice = {
    //   labels: ['A', 'B', 'C'],
    //   datasets: [
    //     {
    //       data: [540, 325, 702],
    //       backgroundColor: [documentStyle.getPropertyValue('--blue-500'), documentStyle.getPropertyValue('--yellow-500'), documentStyle.getPropertyValue('--green-500')],
    //       hoverBackgroundColor: [documentStyle.getPropertyValue('--blue-400'), documentStyle.getPropertyValue('--yellow-400'), documentStyle.getPropertyValue('--green-400')]
    //     }
    //   ]
    // };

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

  }

}


