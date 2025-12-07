import { Type } from "@angular/compiler";

export class RestrictionType {
    constructor(
        public restrictionTypeID: number | null = null,
        public restrictionTypeDes: string |null=null,
        public code:number|null=null
    ) {

    }
}