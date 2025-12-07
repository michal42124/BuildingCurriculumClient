export class BuildingCurriculumContents {
    constructor(
        public buildingCurriculumContentsID:number| null = null,
        public contentsNum:number,
        public buildingCurriculumID:number| null = null,
        public minimumContentPercentage:number| null = null,
        public minimumContentHours:number| null = null,
        public idLearningContents:number|null=null
    ) { }
}
        