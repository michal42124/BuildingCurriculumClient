export class DraftBuildingCurriculumStudent {
    constructor(
        public draftBuildingCurriculumStudentID: number=0,
        public userID :number|null=null,
        public buildingCurriculumID: number|null=null,
        // public courseID:number|null=null,
        public groupSemesterPerCourse: number | null = null
    ) {
    }
}