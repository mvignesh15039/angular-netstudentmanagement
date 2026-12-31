import { TestBed } from '@angular/core/testing';
import { StudentApiservice } from './student-apiservice';

describe('StudentApiservice', () => {
  let service: StudentApiservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudentApiservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
