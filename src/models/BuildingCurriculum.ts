import { BuildingCurriculumContents } from "./BuildingCurriculumContents";
import { BuildingCurriculumDay } from "./BuildingCurriculumDay";
import { BuildingCurriculumPurposeStudies } from "./BuildingCurriculumPurposeStudies";
import { BuildingCurriculumTime } from "./BuildingCurriculumTime";
import { BuildingCurriculumTypeLearn } from "./BuildingCurriculumTypeLearn";

export class BuildingCurriculum {
    constructor(
        public buildingCurriculumID: number = 0,
        public locationID: number = 0,
        public schoolID: number = 0,
        public buildingCurriculumName: string,
        public payment: number = 0,
        public sumDiscount: number = 0,
        public percentageDiscount: number = 0,
        public roomId: number = 0,
        // public purposeStudies: number = 0,
        public minPrice: number=0,
        public maxPrice: number = 0,
        public minHours: number=0,
        public maxHours: number=0,
        public loction :Location,
        public APP_BuildingCurriculumDays: BuildingCurriculumDay[]=[],
        // new BuildingCurriculumDay(0, null)
        // new BuildingCurriculumTime(0, null, null)
       public APP_BuildingCurriculumTimes: BuildingCurriculumTime[] = [],
       public APP_BuildingCurriculumContents: BuildingCurriculumContents []= [],
       public APP_BuildingCurriculumTypeLearn: BuildingCurriculumTypeLearn []= [],
       public APP_BuildingCurriculumPurposeStudies: BuildingCurriculumPurposeStudies []= [],

    ) { }
}
