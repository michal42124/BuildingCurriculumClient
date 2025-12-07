import { Days } from "./Days";
import { GroupSemesterPerCourse } from "./GroupSemesterPerCourse";

export class BuildingCurriculumCourseTimes {
    constructor(
        public idBuildingCurriculumCourseTimes?:number,
        public apP_GroupSemesterPerCourse?:GroupSemesterPerCourse,
        public startTime?:Date,
        public endTime?:Date,
        public t_Days?:Days
    ) { }
}