import { Course } from "./Course";

export class EventsAndVacation {
    constructor(public eventsAndVacationsID: number | null = null,
        public schoolID: number | null = null,
        public eventName: string | null = null,
        public eventType: number | null = null,
        public hebrewDate: Date | null = null,
        public gregorianDate: Date | null = null,
        public semesterID: number | null = null,
        // public Semester: Semester | null = null,
        public CourseID: number | null = null,
        public Course:Course | null = null,
        public UserCreatedID: number | null = null,
        public DateCreated: Date | null = null,
        public UserUpdatedID: number | null = null,
        public DateUpdate: Date | null = null,) { }
}
