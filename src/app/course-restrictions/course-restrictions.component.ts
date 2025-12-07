import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RestrictionTypeService } from '../services/restriction-type.service';
import { RestrictionType } from 'src/models/RestrictionType';
import { CourseField } from 'src/models/CourseField';
import { CourseFieldService } from '../services/course-field.service';
import { Type } from '@angular/compiler';
import { BuildingCurriculumRestrictions } from 'src/models/BuildingCurriculumRestrictions';
import { RestrictionsService } from '../services/restrictions.service';
import { CourseRestrictions } from 'src/models/CourseRestrictions';

@Component({
  selector: 'app-course-restrictions',
  templateUrl: './course-restrictions.component.html',
  styleUrls: ['./course-restrictions.component.css']
})
export class CourseRestrictionsComponent {
  //??? this is my changes in the first branch
  restrictions: RestrictionType[] = [];
  showRestrictions: string[] = [];
  showCoursesField: string[] = [];
  selectedRestriction: string = "";
  courses: CourseField[] = [];
  selectedCourseField: string = "";
  numberFlag: boolean = false;
  dateFlag: boolean = false;
  textFlag: boolean = false;

 courseRestrictionsArr:BuildingCurriculumRestrictions[]=[];
courseRestrictions:BuildingCurriculumRestrictions=new BuildingCurriculumRestrictions();
isNotChanged:boolean=true;
constructor(public action: Router, public courseFieldService: CourseFieldService,public restrectionsService:RestrictionsService,public restrectionsTypeService:RestrictionTypeService ) { }
funcIsNotChanged(){
this.isNotChanged=false;
}
saveTheRestrictions(){
  this.courseRestrictionsArr.push(this.courseRestrictions);
  this.restrectionsService.addListRestrictions(this.courseRestrictionsArr).subscribe((success) => {
    },
      (error) => {
        alert("שגיאה בנתונים");
      })

  this.courseRestrictions=new BuildingCurriculumRestrictions();
  this.selectedCourseField="";
  this.courseRestrictionsArr=[];
  this.numberFlag=false;
  this.dateFlag=false;
  this.textFlag=false;
}
  showTheType() {
    var idRestriction=this.courses.find(c=>c.courseFieldDes==this.selectedCourseField)?.restrictionTypeId;
    var typeRestriction=this.restrictions.find(r=>r.restrictionTypeID==idRestriction)?.restrictionTypeDes;
    if (typeRestriction === "Number") {
      this.numberFlag = true;
      this.dateFlag = false;
      this.textFlag = false;
    }
    else if (typeRestriction == "Date") {
      this.numberFlag = false;
      this.dateFlag = true;
      this.textFlag = false;
    }
    else if (typeRestriction == "Text") {
      this.numberFlag = false;
      this.dateFlag = false;
      this.textFlag = true;
    }
  }

  addRestriction() {
    this.numberFlag=false;
    this.dateFlag=false;
    this.textFlag=false;
    var courseFieldId= this.courses.find(c=>c.courseFieldDes==this.selectedCourseField)?.courseFieldID;
    this.courseRestrictionsArr.push(this.courseRestrictions);
    this.courseRestrictions=new BuildingCurriculumRestrictions();
    this.selectedCourseField="";
  }
  ngOnInit(): void {

    this.restrectionsTypeService.getRestrictions().subscribe((success) => {
      this.restrictions = success;
    },
      (error) => {
        alert("שגיאה בנתונים");
      })

    this.courseFieldService.getCourses().subscribe((success) => {
      this.courses = success;
      this.courses.forEach(c=>{if(c.courseFieldDes!=null){this.showCoursesField.push(c.courseFieldDes)}});
    },
      (error) => {
        alert("שגיאה בנתונים");
      })
  }
}
