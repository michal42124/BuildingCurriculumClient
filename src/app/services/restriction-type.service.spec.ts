import { TestBed } from '@angular/core/testing';

import { RestrictionTypeService } from './restriction-type.service';

describe('RestrictionTypeService', () => {
  let service: RestrictionTypeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RestrictionTypeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
