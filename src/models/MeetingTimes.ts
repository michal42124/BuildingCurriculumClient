export class MeetingTimes {
    constructor(
        public groupSemesterPerCourseID: number | null = null,
        public meetingDay: number | null = null,
        public fromHour: string | null = null,
        public toHour: string | null = null
    ) {

    }
}