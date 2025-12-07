import {Component, HostListener,OnInit } from '@angular/core';
import { CalendarOptions } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import { HDate } from '@hebcal/core';
import { EventForCalendar } from 'src/models/EventForCalendar';
import { GroupSemesterPerCourse } from 'src/models/GroupSemesterPerCourse';
import { MeetingTimes } from 'src/models/MeetingTimes';
import { GroupSemesterPerCourseService } from '../services/group-semester-per-course.service';
import { MeetingTimesService } from '../services/meeting-times.service';
import interactionPlugin from '@fullcalendar/interaction';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import { EventsTypeService } from '../services/events-type.service';
import { EventsType } from 'src/models/EventsType';
import { EventsAndVacationService } from '../services/events-and-vacation.service';
import { EventsAndVacation } from 'src/models/EventsAndVacation';
import { BuildingCurriculumService } from '../services/building-curriculum.service';
import { BuildingCurriculum } from 'src/models/BuildingCurriculum';
import multiMonthPlugin from '@fullcalendar/multimonth'
@Component({
  selector: 'app-yearly-calendar',
  templateUrl: './yearly-calendar.component.html',
  styleUrls: ['./yearly-calendar.component.css']
})
export class YearlyCalendarComponent implements OnInit{
  //variables
  receivedData: Date = new Date();
  receivedDataString: string | undefined;
  isVacation: boolean = false;
  selectedEventType: any | undefined;
  endVacation: Date | undefined;
  arg: any;
  visible: boolean = false;
  visibleEventType: boolean = false;
  titleAddEvent: string = "";
  hoursInDay: number = 14;
  date: Date = new Date();
  groupSemesterPerCourse: GroupSemesterPerCourse = new GroupSemesterPerCourse();
  myDatePicker: boolean = false;
  scrHeight: any;
  scrWidth: any;
  calendarRef: any;
  isSaveEvent: boolean = false;
  info: any;
  //array
  EventsTypes: EventsType[] = [];
  EventsTypesOptions: any[] = [];
  meetingTimesArr: MeetingTimes[] = [];
  eventsAndVacationsArr: EventsAndVacation[] = [];
  EventsAndVacationToSave: EventsAndVacation[] = [];
  GroupSemesterPerCourseToSave: GroupSemesterPerCourse[] = [];
  eventsList: EventForCalendar[] = [];
  buildingcurriculumArr: BuildingCurriculum[] = [];
  buildingcurriculumOptions: any[] = [];
  calendarOptions: CalendarOptions = {
    plugins: [multiMonthPlugin,dayGridPlugin, interactionPlugin, timeGridPlugin, listPlugin],
    initialView: 'multiMonthYear',
    //  initialView: 'dayGridMonth',
    //  plugins: [dayGridPlugin, interactionPlugin, timeGridPlugin, listPlugin],
    locale: 'he',
    direction: 'rtl',
    dayCellContent: this.myHebrewDate,
    monthStartFormat: this.myHebrewDate,
    contentHeight: '82vh',
    titleFormat: (info: any) => {
      const start = info.start.marker;
      const yearH = new HDate(start).renderGematriya(true);
      const arrDate=yearH.split(' ');
      const gregorianMonth = new Date(start);
      const yearG = gregorianMonth.getFullYear();
      return `${arrDate[2] + ' - '+ yearG}`;
    },
    multiMonthTitleFormat:(info:any)=>{
      const start = info.start.marker;
      const monthName = new HDate(start).renderGematriya(true);
      const arrDate=monthName.split(' ');
      const gregorianMonth=new Date(start);
      const monthG = gregorianMonth.toLocaleString('he-IL', { month: 'long' });
      return `${arrDate[1]+' - '+monthG}`;
    },
    views: {
      dayGridPlugin: {
        titleFormat: { month: "long" },
      }
    },
    headerToolbar: {
      left: 'next',
      right: 'prev',
      center: 'title'
    },
    buttonText: {
      today: 'היום'
    },
    dateClick: this.handleDateClick.bind(this),
  };

  constructor(public buildingCurriculumService: BuildingCurriculumService, public eventsAndVacationService: EventsAndVacationService, public eventsTypeService: EventsTypeService, public meetingTimesService: MeetingTimesService, public groupSemesterPerCourseService: GroupSemesterPerCourseService) {
    // this.eventsTypeService.getAllEventTypes().subscribe(succ => {
    //   this.EventsTypes = succ;
    //   this.EventsTypesOptions = this.EventsTypes.map(item => {
    //     return {
    //       name: item.description,
    //       code: item.eventsTypeID
    //     }
    //   })
    // })
    this.getMeetings();
    this.getEventsAndVacations();
  }

  ngOnInit(): void {
    this.onResize();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event?: any) {
    this.scrHeight = window.innerHeight;
    this.scrWidth = window.innerWidth;
    if (this.scrWidth < 800) {
    }
  }

  receiveDataFromChild(data: Date) {
    this.receivedData = data;
    this.receivedDataString = this.myFullHebrewDate(data);
  }

  myHebrewDate(arg: any) {
    let loaziDate = arg.date;
    const hd2 = new HDate(loaziDate);
    const date = hd2.renderGematriya();
    const loazi = new Date(loaziDate).getDate().toString()
    // const numberOfSpaces = 23;
    // const spaceString = '\u00A0'.repeat(numberOfSpaces);
    const HGDate = date.substring(0, 3) + '-' + loazi;
    return HGDate;
  }
  gregorianDate(arg: any) {

    let loaziDate = arg.date;
    const hd2 = new Date(loaziDate);
    return hd2.getDate().toString();
  }

  myFullHebrewDate(myDate: Date) {
    let loaziDate = myDate;
    const hd2 = new HDate(loaziDate);
    const date = hd2.renderGematriya();
    return date.replace(/[\u0591-\u05BD\u05BF-\u05C2\u05C4\u05C5\u05C7]/g, '');
  }

  calendarOptionsFunc(): Promise<void> {
    let cal = this.calendarOptions;
    return new Promise<void>((resolve) => {
      this.calendarOptions = {
        // initialView: 'dayGridMonth',
        // plugins: [dayGridPlugin, interactionPlugin, timeGridPlugin, listPlugin],
        initialView: 'multiMonthYear',
        plugins: [multiMonthPlugin,dayGridPlugin, interactionPlugin, timeGridPlugin, listPlugin],
        locale: 'he',
        direction: 'rtl',
        dayCellContent: this.myHebrewDate,
        monthStartFormat: this.myHebrewDate,
        contentHeight: '82vh',
        titleFormat: (info: any) => {
          const start = info.start.marker;
          const yearH = new HDate(start).renderGematriya(true);
          const arrDate=yearH.split(' ');
          const gregorianMonth = new Date(start);
          const yearG = gregorianMonth.getFullYear();
          return `${arrDate[2] + ' - '+ yearG}`;
        },
        multiMonthTitleFormat:(info:any)=>{
          const start = info.start.marker;
          const monthName = new HDate(start).renderGematriya(true);
          const arrDate=monthName.split(' ');
          const gregorianMonth=new Date(start);
          const monthG = gregorianMonth.toLocaleString('he-IL', { month: 'long' });
          return `${arrDate[1]+' - '+monthG}`;
        },
        views: {
          dayGridPlugin: {
            titleFormat: { month: "long" },
          }
        },
        eventOrderStrict: false,
        events: this.eventsList,
        eventDidMount: (info) => {
          this.info = info
          let eventSize = info.event.extendedProps['size'];
          let eventFontSize = info.event.extendedProps['fontSize'];
          let className = info.event.extendedProps['classCSS']
          info.el.style.width = eventSize;
          info.el.style.fontSize = eventFontSize;
          if (className === 'highlighted-day') {
            this.info.el.parentNode.parentNode.parentNode.classList.add('highlighted-day');
            this.info.el.classList.add('vacation-day');
          }
        },
        dateClick: this.handleDateClick.bind(this)
      };
      resolve();
    })
  }

  handleDateClick(arg: any) {
    const calendarApi = arg.view.calendar;
    this.visibleEventType = true;
    this.arg = arg
  }

  saveEvent(event: string) {
    const calendarApi = this.arg.view.calendar;
    // if ((event != "" || event != null) && this.selectedEventType.name != "חופש מהקורס" && this.selectedEventType.naem != "חופשת סמסטר") {
      // calendarApi.addEvent({
      //   title: event,
      //   start: this.arg.date,
      //   allDay: this.arg.allDay
      // });
      // const groupSemesterPerCourse: GroupSemesterPerCourse = new GroupSemesterPerCourse(null, null, null, null, null, null, null, null, null, event, this.arg.date, null, "pink");
      // this.GroupSemesterPerCourseToSave.push(groupSemesterPerCourse);
      // this.groupSemesterPerCourseService.addGroupSemesterPerCourse(groupSemesterPerCourse).subscribe(succ => {
      //   console.log("add GroupsemesterPerCourse ", succ)
      //   alert("הקורס נשמר בהצלחה!!")
      // });
    // }
    // else if (this.selectedEventType.name === "חופש מהקורס" || this.selectedEventType.naem != "חופשת סמסטר") {
      this.addVacationEvent(this.receivedData, event)
    // }
    this.visibleEventType = false;
    this.titleAddEvent = "";
    this.selectedEventType = null
    this.receivedDataString = ""
    this.isVacation = false;
  }

  selectedEventTypeFunc() {
    if (this.selectedEventType?.name === 'חופש מהקורס' || this.selectedEventType.name === "חופשת סמסטר") {
      this.isVacation = true;
    } else {
      this.isVacation = false;
    }
  }

  addVacationEvent(endDate: Date, event: string) {
    const startDate: Date = this.arg.date;
    const calendarApi = this.arg.view.calendar;
    while (startDate <= endDate) {
      calendarApi.addEvent({
        title: event,
        start: startDate,
        allDay: this.arg.allDay
      });
      const date = this.info.event.start;

      if (date.getDate() === startDate.getDate() && date.getMonth() === startDate.getMonth() && date.getFullYear() === startDate.getFullYear()) {
        // Add custom CSS class to change the background color
        this.info.el.parentNode.parentNode.parentNode.classList.add('highlighted-day');
        this.info.el.classList.add('vacation-day');
      }
      //צריך לשנות את השדה HebrewDate לשדה מסוג string ולא מסוג date
      const eventsAndVacation: EventsAndVacation = new EventsAndVacation(null, null, event, 0, startDate, startDate, null, null, null)
      this.EventsAndVacationToSave.push(eventsAndVacation)

      startDate.setDate(startDate.getDate() + 1)
      this.eventsAndVacationService.addEventsAndVacations(eventsAndVacation).subscribe(succ => {

        // alert("החופשה נשמרה בהצלחה!!")
      });


    }
  }
  getEventsAndVacations() {
    this.eventsAndVacationService.getAllEventsAndVacations().subscribe(succ => {
      this.eventsAndVacationsArr = succ;
      this.eventsAndVacationsArr.forEach(event => {

        //חסר במודל תאריך סיום חופשה ואז לעבור בלולאה ולמלא מתחילת החופשה ועד הסוף בארוע - חופש
        this.eventsList.push(new EventForCalendar(event.eventName === null ? "no name" : event.eventName, event.gregorianDate === null ? new Date().toString().substring(0, 10) : event.gregorianDate.toString().substring(0, 10), '10:00-13:00', 'green', 'green', '100%', '80%', 'highlighted-day'));
        // const date = this.info.event.start;

        // if (event.gregorianDate!=null&&date.getDate() === event.gregorianDate.getDate() && date.getMonth() === event.gregorianDate.getMonth() && date.getFullYear() === event.gregorianDate.getFullYear()) {
        // Add custom CSS class to change the background color
        // this.info.el.parentNode.parentNode.parentNode.classList.add('highlighted-day');
        // this.info.el.classList.add('vacation-day');
        // }
      })
    })
  }

  getMeetings() {
    this.meetingTimesService.getMeetingTimes().subscribe(succ => {
      this.meetingTimesArr = succ;
      this.myForeach();
    })
  }

  async myForeach() {
    const promises: Promise<any>[] = [];
    this.meetingTimesArr.forEach(p => {
      const promise = new Promise<void>((resolve) => {
        this.groupSemesterPerCourseService.getGroupSemesterPerCourseById(p.groupSemesterPerCourseID == null ? 0 : p.groupSemesterPerCourseID).subscribe(succj => {
          this.groupSemesterPerCourse = succj;
          let hour;
          let fromDateStr;
          if (this.groupSemesterPerCourse.fromDate == undefined)
            fromDateStr = ""
          else
            fromDateStr = this.groupSemesterPerCourse.fromDate.toString().substring(0, 10);
          hour = p.fromHour?.substring(11, 16) + "-" + p.toHour?.substring(11, 16);
          this.groupSemesterPerCourse.color === null ? this.groupSemesterPerCourse.color = '#94b3ff' : this.groupSemesterPerCourse.color;
          this.eventsList.push(new EventForCalendar(this.groupSemesterPerCourse.meetingName == null ? 'no name' : this.groupSemesterPerCourse.meetingName, fromDateStr, hour, this.groupSemesterPerCourse.color, this.groupSemesterPerCourse.color, this.calcSize(p), this.calcFontSize(p), 'none'))
          if (this.groupSemesterPerCourse.numberOfMeetings != null) {
            for (let i = 0; i < this.groupSemesterPerCourse.numberOfMeetings - 1; i++) {
              if (this.groupSemesterPerCourse.fromDate == undefined)
                fromDateStr = ""
              else
                fromDateStr = this.groupSemesterPerCourse.fromDate.toString().substring(0, 10);
              hour = p.fromHour?.substring(11, 16) + "-" + p.toHour?.substring(11, 16);
              this.groupSemesterPerCourse.color === null ? this.groupSemesterPerCourse.color = '#94b3ff' : this.groupSemesterPerCourse.color;
              let numberOfDaysToAdd = 8;
              if (this.groupSemesterPerCourse.fromDate != null && i == 0) {
                this.date = new Date(this.groupSemesterPerCourse.fromDate);
              }
              if (this.date != null) {
                if (i !== 0) numberOfDaysToAdd = 7
                this.date.setDate(this.date.getDate() + numberOfDaysToAdd);
                fromDateStr = this.date.toISOString().substring(0, 10);
                this.eventsList.push(new EventForCalendar(this.groupSemesterPerCourse.meetingName == null ? 'no name' : this.groupSemesterPerCourse.meetingName, fromDateStr, hour, this.groupSemesterPerCourse.color, this.groupSemesterPerCourse.color, this.calcSize(p), this.calcFontSize(p), 'none'))
              }
            }
          }
          this.eventsList.sort((a, b) => {
            const timeRangeA = a.timeRanges;
            const timeRangeB = b.timeRanges;
            return timeRangeA.localeCompare(timeRangeB);
          });
          resolve();
        });
      });

      promises.push(promise);
    });
    await Promise.all(promises);
    await this.calendarOptionsFunc();
  }

  calcSize(meetingTimes: MeetingTimes) {
    let fromHour = meetingTimes.fromHour?.substring(11, 13);
    let toHour = meetingTimes.toHour?.substring(11, 13);
    let f: number = 0, t: number = 0;
    if (fromHour != null && toHour != null) {
      f = parseInt(fromHour);
      t = parseInt(toHour);
      let rangeTime = t - f;
      let size = (rangeTime / this.hoursInDay) * 100 * 3;
      if (size === 0) size = (1 / this.hoursInDay) * 100 * 3;
      if (this.scrWidth < 800) {
        size = 100;
      }
      // return size + '%'
    }
    return '100%';
  }
  calcFontSize(meetingTimes: MeetingTimes) {
    return '70%';
  }

  checkDate() {
    let date1 = new Date('2023-07-31')
    let date2 = new Date('2023-08-31')
    let small = date1 < date2
    let big = date1 > date2

  }
  displayDatePicker = false;

  showDatePicker() {
    this.displayDatePicker = true;
  }
  func() {
    this.myDatePicker = true

  }
  closeDatePicker() {
    this.myDatePicker = false;
    this.displayDatePicker = false;
  }
  closeAddEvent() {
    this.visibleEventType = false;
    this.titleAddEvent = "";
    this.selectedEventType = null
    this.receivedDataString = "";
    this.isVacation = false;

  }
}
