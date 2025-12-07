import { TestBed } from '@angular/core/testing';

import { PurposeStudiesService } from './purpose-studies.service';

describe('PurposeStudiesService', () => {
  let service: PurposeStudiesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PurposeStudiesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
