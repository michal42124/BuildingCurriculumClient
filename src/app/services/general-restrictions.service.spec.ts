import { TestBed } from '@angular/core/testing';

import { GeneralRestrictionsService } from './general-restrictions.service';

describe('GeneralRestrictionsService', () => {
  let service: GeneralRestrictionsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GeneralRestrictionsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
