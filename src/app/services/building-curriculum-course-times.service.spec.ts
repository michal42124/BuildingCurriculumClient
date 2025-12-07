import { TestBed } from '@angular/core/testing';

import { BuildingCurriculumCourseTimesService } from './building-curriculum-course-times.service';

describe('BuildingCurriculumCourseTimesService', () => {
  let service: BuildingCurriculumCourseTimesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BuildingCurriculumCourseTimesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
