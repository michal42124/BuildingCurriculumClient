import { TestBed } from '@angular/core/testing';

import { EventsTypeService } from './events-type.service';

describe('EventsTypeService', () => {
  let service: EventsTypeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EventsTypeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
