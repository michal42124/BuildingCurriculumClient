export class Profession{
    constructor(
        public name:number|null=null,
        public coordinatorID:number|null=null,
        public schoolID:number|null=null,
        public userCreatedID:number|null=null,
        public dateCreate:Date|null=null,
        public userUpdatedID:number|null=null,
        public dateUpdate:Date|null=null,
        public professionCategoryID:number|null=null,
        public isActive:boolean|null=null,
        public uniqueCodeID:number|null=null,
        public coordinationTypeId:number|null=null){}
}