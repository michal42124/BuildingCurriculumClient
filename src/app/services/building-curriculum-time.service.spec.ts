import { TestBed } from '@angular/core/testing';

import { BuildingCurriculumTimeService } from './building-curriculum-time.service';

describe('BuildingCurriculumTimeService', () => {
  let service: BuildingCurriculumTimeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BuildingCurriculumTimeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
