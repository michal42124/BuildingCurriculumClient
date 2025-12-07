import { Time } from "@angular/common";

export class BuildingCurriculumTime {
    constructor(
        public BuildingCurriculumTimeID:number|null=null,
        public buildingCurriculumID: number|null=null,
        public startTime: string|null=null,
        public endTime: string|null=null
    ) { }
}