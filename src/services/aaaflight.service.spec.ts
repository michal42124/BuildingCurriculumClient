import { TestBed } from '@angular/core/testing';

import { AaaflightService } from './aaaflight.service';

describe('AaaflightService', () => {
  let service: AaaflightService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AaaflightService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
