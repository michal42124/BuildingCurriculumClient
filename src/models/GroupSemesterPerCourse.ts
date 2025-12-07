import { Course } from "./Course";

export class GroupSemesterPerCourse {
    constructor(
        public idGroupSemesterPerCourse?:number,
        public semesterID: number | null = null,
        public courseID: number | null = null,
        public apP_Course:Course|null=null,
        public groupID: number | null = null,
        public code: string | null = null,
        public numberOfMeetings: number | null = null,
        public location: number | null = null,
        public maximumRegistrantsForTheCourse: number | null = null,
        public minimumRegistrantsRequired: number | null = null,
        public conditionalOnTheNumberOfRegistrants: number | null = null,
        public meetingName: string | null = null,
        public fromDate: Date | null = null,
        public toDate: number | null = null,
        public color: string | null = null
    ) {

    }
}