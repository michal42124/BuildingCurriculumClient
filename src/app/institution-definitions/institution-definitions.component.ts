import { Component, OnInit } from '@angular/core';
import { CourseRestrictions } from 'src/models/CourseRestrictions';
import { GeneralRestrictions } from 'src/models/GeneralRestrictions';
import { GeneralRestrictionsService } from '../services/general-restrictions.service';
import { CourseRestrictionsService } from '../services/course-restrictions.service';
import { forkJoin } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { take } from 'rxjs/operators';


@Component({
  selector: 'app-institution-definitions',
  templateUrl: './institution-definitions.component.html',
  styleUrls: ['./institution-definitions.component.css']
})
export class InstitutionDefinitionsComponent implements OnInit{

  generalRestrictions: GeneralRestrictions = new GeneralRestrictions();
  courseRestrictions: CourseRestrictions = new CourseRestrictions();
  lessons: any[] = [];

  constructor(public generalRestrictionService: GeneralRestrictionsService, public courseRestrictionsService: CourseRestrictionsService, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.lessons = [
      { name: 'תורה', code: 'tora', color: "gray" },
      { name: 'דינים', code: 'dinim', color: "pink" },
      { name: 'יהדות', code: 'yahdut', color: "red" },
      { name: 'השמעיני', code: 'hashmieni', color: "yellow" },
      { name: 'אנגלית', code: 'english', color: "aqua" },
      { name: 'מתמטיקה', code: 'math', color: "lightblue" },
    ];
  }


  addRestriction() {

  }
  save(form: any) {

    forkJoin([
      this.generalRestrictionService.addGeneralRestrictions(this.generalRestrictions),
      this.courseRestrictionsService.addCourseRestrictions(this.courseRestrictions),
      this.route.params.pipe(take(1))
    ]).subscribe(succ => {

    },
      err => {
        console.log("generalRestrictions",this.generalRestrictions)
        console.log("courseRestrictions",this.courseRestrictions)
        console.log("oopss")
      }
    );
  }

}
