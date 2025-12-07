import { TestBed } from '@angular/core/testing';

import { BuildingCurriculumTypeLearnService } from './building-curriculum-type-learn.service';

describe('BuildingCurriculumTypeLearnService', () => {
  let service: BuildingCurriculumTypeLearnService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BuildingCurriculumTypeLearnService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
