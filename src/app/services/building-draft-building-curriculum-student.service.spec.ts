import { TestBed } from '@angular/core/testing';

import { BuildingDraftBuildingCurriculumStudentService } from './building-draft-building-curriculum-student.service';

describe('BuildingDraftBuildingCurriculumStudentService', () => {
  let service: BuildingDraftBuildingCurriculumStudentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BuildingDraftBuildingCurriculumStudentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
