import { TestBed } from '@angular/core/testing';
import { SmartProduct } from './smart-product';

describe('SmartProduct', () => {
  let service: SmartProduct;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SmartProduct);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
