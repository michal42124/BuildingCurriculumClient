import { TestBed } from '@angular/core/testing';

import { RegistrantCitiesService } from './registrant-cities.service';

describe('RegistrantCitiesService', () => {
  let service: RegistrantCitiesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RegistrantCitiesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
