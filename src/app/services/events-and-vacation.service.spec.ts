import { TestBed } from '@angular/core/testing';

import { EventsAndVacationService } from './events-and-vacation.service';

describe('EventsAndVacationService', () => {
  let service: EventsAndVacationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EventsAndVacationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
