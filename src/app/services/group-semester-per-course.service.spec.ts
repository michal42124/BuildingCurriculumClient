import { TestBed } from '@angular/core/testing';

import { GroupSemesterPerCourseService } from './group-semester-per-course.service';

describe('GroupSemesterPerCourseService', () => {
  let service: GroupSemesterPerCourseService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GroupSemesterPerCourseService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
