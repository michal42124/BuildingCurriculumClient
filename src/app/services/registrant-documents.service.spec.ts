import { TestBed } from '@angular/core/testing';

import { RegistrantDocumentsService } from './registrant-documents.service';

describe('RegistrantDocumentsService', () => {
  let service: RegistrantDocumentsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RegistrantDocumentsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
