import { Days } from "./Days";

export class BuildingCurriculumDay {
    constructor(
        public buildingCurriculumID?: number |null,
        public dayId?:number|null,
        public t_Days?: Days |null
    ) { }
}
