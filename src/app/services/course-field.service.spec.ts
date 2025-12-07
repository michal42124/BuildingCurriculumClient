import { TestBed } from '@angular/core/testing';

import { CourseFieldService } from './course-field.service';

describe('CourseFieldService', () => {
  let service: CourseFieldService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CourseFieldService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
