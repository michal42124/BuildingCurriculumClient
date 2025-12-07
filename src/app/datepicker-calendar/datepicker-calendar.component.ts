import { Component } from '@angular/core';
import { EventEmitter, Output, } from '@angular/core';
import { CalendarOptions } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import { HDate } from '@hebcal/core';
import interactionPlugin from '@fullcalendar/interaction';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';

@Component({
  selector: 'app-datepicker-calendar',
  templateUrl: './datepicker-calendar.component.html',
  styleUrls: ['./datepicker-calendar.component.css']
})
export class DatepickerCalendarComponent {
  constructor() {
  }
  @Output() dataToParent = new EventEmitter<Date>();
  dateToParent: Date | undefined;
  selectedDate!: Date;
  calendarOptions: CalendarOptions = {
    initialView: 'dayGridMonth',
    plugins: [dayGridPlugin, interactionPlugin, timeGridPlugin, listPlugin],
    locale: 'he',
    direction: 'rtl',
    dayCellContent: this.myHebrewDate,
    monthStartFormat: this.myHebrewDate,
    contentHeight: '30vh',
    height: '30vh',
    titleFormat: (info: any) => {
      const start = info.start.marker;
      const monthName = new HDate(start).renderGematriya(true).substring(3);
      const gregorianMonth = new Date(start);
      const monthG = gregorianMonth.toLocaleString('he-IL', { month: 'long' });
      const yearG = gregorianMonth.getFullYear();
      const dateG = monthG + yearG
      return `${monthName}\n${dateG}`;
    },
    views: {
      dayGridPlugin: {
        titleFormat: { month: "long" },
      }
    },
    buttonText: {
      today: 'היום',
    },
    headerToolbar: {
      left: 'next',
      right: 'prev',
      center: 'title'
    },
    dateClick: this.handleDateClick.bind(this)
  };
  // myHebrewDate(arg: any) {
  //   let loaziDate = arg.date;
  //   const hd2 = new HDate(loaziDate);
  //   const date = hd2.renderGematriya();
  //   return date.substring(0, 3);
  // }
  cancelDate() {

  }
  confirmDate() {

  }
  handleDateClick(arg: any) {
    const myDateToParent = arg.date;
    this.dataToParent.emit(myDateToParent);
    return arg.date;
  }
  myHebrewDate(arg: any) {
    let loaziDate = arg.date;
    const hd2 = new HDate(loaziDate);
    const date = hd2.renderGematriya();
    const loazi = new Date(loaziDate).getDate().toString()
    // const numberOfSpaces = 23;
    // const spaceString = '\u00A0'.repeat(numberOfSpaces);
    const HGDate = `${date.substring(0, 3)} - ${loazi}`;
    return HGDate;
  }
  gregorianDate(arg: any) {
    let loaziDate = arg.date;
    const hd2 = new Date(loaziDate);
    return hd2.getDate().toString();
  }
}
