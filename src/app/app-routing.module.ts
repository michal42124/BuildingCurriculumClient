import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProgramSettingsComponent } from './program-settings/program-settings.component';
import { GetBuildingCurriculumComponent } from './get-building-curriculum/get-building-curriculum.component';
import { ShowBuildingCurriculumCourseComponent } from './show-building-curriculum-course/show-building-curriculum-course.component';
import { CourseRestrictionsComponent } from './course-restrictions/course-restrictions.component';
import { LocationComponent } from './location/location.component';

import { CalendarComponent } from './calendar/calendar.component';
import { TaskSchedulingComponent } from './task-scheduling/task-scheduling.component';
import { YearlyCalendarComponent } from './yearly-calendar/yearly-calendar.component';
import { InstitutionDefinitionsComponent } from './institution-definitions/institution-definitions.component';
import { DatepickerCalendarComponent } from './datepicker-calendar/datepicker-calendar.component';
import { ScheduleComponent } from './schedule/schedule.component';
import { ScheduleGroupComponent } from './schedule-group/schedule-group.component';
import { ActionComponent } from './action/action.component';
import { SendEmailComponent } from './send-email/send-email.component';
import { AaaflightComponent } from './aaaflight/aaaflight.component';
import { AaapackageComponent } from './aaapackage/aaapackage.component';

const routes: Routes = [
  { path: 'programSettings', component: ProgramSettingsComponent },
  { path: 'getBuildingCurriculumByID', component: GetBuildingCurriculumComponent },
  { path: "show", component: ShowBuildingCurriculumCourseComponent },
  { path: "restriction", component: CourseRestrictionsComponent },
  { path: "calendar", component: CalendarComponent },
  { path: "location", component: LocationComponent },
  { path: "institution-definitions", component: InstitutionDefinitionsComponent },
  { path: '', redirectTo: 'ProgramSettings', pathMatch: 'full' },

  { path: "task-scheduling", component: TaskSchedulingComponent },
  { path: "yearly-calendar", component: YearlyCalendarComponent },
  { path: "schedule", component: ScheduleComponent },
  { path: "schedule-group", component: ScheduleGroupComponent },

  { path: "datepicker-calendar", component: DatepickerCalendarComponent },
  { path: "task-scheduling", component: TaskSchedulingComponent },
  { path: "yearly-calendar", component: YearlyCalendarComponent },
  { path: "action", component: ActionComponent },
  { path: "sendEmail", component: SendEmailComponent },
  { path: "flight", component: AaaflightComponent },
  { path: "package/:id", component: AaapackageComponent }


];



@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
