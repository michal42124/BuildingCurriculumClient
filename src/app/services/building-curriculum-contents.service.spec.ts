import { TestBed } from '@angular/core/testing';

import { BuildingCurriculumContentsService } from './building-curriculum-contents.service';

describe('BuildingCurriculumContentsService', () => {
  let service: BuildingCurriculumContentsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BuildingCurriculumContentsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
