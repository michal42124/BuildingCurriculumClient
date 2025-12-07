import { RestrictionType } from "./RestrictionType";

export class CourseField{
    constructor(public courseFieldID:number|null=null,
        public courseFieldDes:string|null=null,
        public tableName:string|null=null ,
        public restrictionTypeId:number|null=null
        ){}
}