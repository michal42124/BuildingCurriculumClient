import { MultiSelectModule } from 'primeng/multiselect';
import { DialogModule } from 'primeng/dialog';
import { NgModule,CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';

// PrimeNg
import { AccordionModule } from 'primeng/accordion';
import { SidebarModule } from 'primeng/sidebar';
import { MenuItem } from 'primeng/api';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { ProgramSettingsComponent } from './program-settings/program-settings.component';
import { DropdownModule } from 'primeng/dropdown';
import { CommonModule, DatePipe } from '@angular/common';
import { NgClass } from '@angular/common';
import {SelectButtonModule} from 'primeng/selectbutton';
import { CalendarModule } from 'primeng/calendar';
import { TriStateCheckboxModule } from 'primeng/tristatecheckbox';
import { PanelMenuModule } from 'primeng/panelmenu';
import { StepsModule } from 'primeng/steps';
import { TooltipModule } from 'primeng/tooltip';
import { RadioButtonModule } from 'primeng/radiobutton';
import { MessagesModule } from 'primeng/messages';
import { RippleModule } from 'primeng/ripple';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { GetBuildingCurriculumComponent } from './get-building-curriculum/get-building-curriculum.component';
import { ShowBuildingCurriculumCourseComponent } from './show-building-curriculum-course/show-building-curriculum-course.component';
import { CourseRestrictionsComponent } from './course-restrictions/course-restrictions.component';
import { SpeedDialModule } from 'primeng/speeddial';
import { MenubarModule } from 'primeng/menubar';
import { FullCalendarModule } from '@fullcalendar/angular';
import { CalendarComponent } from './calendar/calendar.component';
import { LocationComponent } from './location/location.component';
import { InstitutionDefinitionsComponent } from './institution-definitions/institution-definitions.component';
import { DatepickerCalendarComponent } from './datepicker-calendar/datepicker-calendar.component';
import { ScheduleGroupComponent } from './schedule-group/schedule-group.component';
import { ChartModule } from 'primeng/chart';
import { NavbarComponent } from './navbar/navbar.component';
import { YearlyCalendarComponent } from './yearly-calendar/yearly-calendar.component';
import { TaskSchedulingComponent } from './task-scheduling/task-scheduling.component';
// import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { SliderModule } from 'primeng/slider';
import { InputNumberModule } from 'primeng/inputnumber';
import { ScheduleComponent } from './schedule/schedule.component';
import { ActionComponent } from './action/action.component'
import { SendEmailComponent } from './send-email/send-email.component';
import { NgxEditorModule } from 'ngx-editor';
import { AaaflightComponent } from './aaaflight/aaaflight.component';
import { AaapackageComponent } from './aaapackage/aaapackage.component';

@NgModule({
  declarations: [
    AppComponent,
    ProgramSettingsComponent,
    GetBuildingCurriculumComponent,
    ShowBuildingCurriculumCourseComponent,
    CourseRestrictionsComponent,
    CalendarComponent,
    LocationComponent,
    DatepickerCalendarComponent,
    ScheduleGroupComponent,
    ScheduleComponent,
    NavbarComponent,
    YearlyCalendarComponent,
    TaskSchedulingComponent,
    YearlyCalendarComponent,
    TaskSchedulingComponent,
    InstitutionDefinitionsComponent,
    ScheduleComponent,
    ActionComponent,
    SendEmailComponent,
    AaaflightComponent,
    AaapackageComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    InputTextModule,
    ButtonModule,
    SelectButtonModule,
    InputNumberModule,
    DropdownModule,
    CommonModule,
    NgClass,
    HttpClientModule,
    CalendarModule,
    TriStateCheckboxModule,
    PanelMenuModule,
    StepsModule,
    TooltipModule,
    RadioButtonModule,
    MessagesModule,
    RippleModule,
    FullCalendarModule,
    SliderModule,
    FormsModule,
    HttpClientModule,
    SpeedDialModule,
    InputNumberModule,
    FullCalendarModule,
    ReactiveFormsModule,
    DialogModule,
    ChartModule,
    MenubarModule,
    TableModule,
    MultiSelectModule,
    NgxEditorModule,
    AccordionModule

  ],
  providers: [DatePipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA ],
  bootstrap: [AppComponent]


})


export class AppModule { }







