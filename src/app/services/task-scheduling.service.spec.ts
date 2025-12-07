import { TestBed } from '@angular/core/testing';

import { TaskSchedulingService } from './task-scheduling.service';

describe('TaskSchedulingService', () => {
  let service: TaskSchedulingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskSchedulingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
