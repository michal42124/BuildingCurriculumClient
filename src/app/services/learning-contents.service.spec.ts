import { TestBed } from '@angular/core/testing';

import { LearningContentsService } from './learning-contents.service';

describe('LearningContentsService', () => {
  let service: LearningContentsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LearningContentsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
