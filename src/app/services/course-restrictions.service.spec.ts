import { TestBed } from '@angular/core/testing';

import { CourseRestrictionsService } from './course-restrictions.service';

describe('CourseRestrictionsService', () => {
  let service: CourseRestrictionsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CourseRestrictionsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
