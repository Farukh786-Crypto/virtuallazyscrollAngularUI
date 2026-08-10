import { TestBed } from '@angular/core/testing';

import { Postadd } from './postadd';

describe('Postadd', () => {
  let service: Postadd;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Postadd);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
