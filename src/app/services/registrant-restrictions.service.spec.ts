import { TestBed } from '@angular/core/testing';

import { RegistrantRestrictionsService } from './registrant-restrictions.service';

describe('RegistrantRestrictionsService', () => {
  let service: RegistrantRestrictionsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RegistrantRestrictionsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
