import { TestBed } from '@angular/core/testing';
import { SmartProductService } from './smart-product';

describe('SmartProductService', () => {
  let service: SmartProductService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SmartProductService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
