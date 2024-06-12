import { TestBed } from '@angular/core/testing';

import { CustomToastServiceService } from './custom-toast-service.service';

describe('CustomToastServiceService', () => {
  let service: CustomToastServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CustomToastServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
