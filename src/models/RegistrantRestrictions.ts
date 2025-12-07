export class RegistrantRestrictions {
    constructor(
        public buildingCurriculumId?: number,
        public man?: boolean,
        public woman?: boolean,
        public fromAge?: number,
        public toAge?: number
    ) { }
}
