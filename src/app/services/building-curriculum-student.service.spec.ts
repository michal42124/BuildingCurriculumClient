import { TestBed } from '@angular/core/testing';

import { BuildingCurriculumStudentService } from './building-curriculum-student.service';

describe('BuildingCurriculumStudentService', () => {
  let service: BuildingCurriculumStudentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BuildingCurriculumStudentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
