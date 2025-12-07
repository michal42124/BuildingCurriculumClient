export class User{

  constructor(
    public iduserPerSchool?:number,
    public userId?:number,
    public schoolId?:number,
    public contactInformationId?:number,
    public isActive?:boolean,
    public note?:string,
    public typeUserId?:number,
    public uniqueCodeId?:number,
    public dateOfStartWork?:Date,
    public firstName?:string,
    public lastName?:string,
    public fullName?:string,
    public genderId?:number,
    public birthId?:number,
    public statusId?:number,
    public foreignLastName?:string,
    public foreignFirstName?:string,
    public previusName?:string,
    public yearsOfEducation?:number,
    public yearsOfSeniority?:number,
    public degreeId?:number,
    public addressId?:number
  ) {

  }
}
