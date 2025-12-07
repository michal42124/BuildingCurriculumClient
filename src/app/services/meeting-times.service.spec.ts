import { TestBed } from '@angular/core/testing';

import { MeetingTimesService } from './meeting-times.service';

describe('MeetingTimesService', () => {
  let service: MeetingTimesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MeetingTimesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
