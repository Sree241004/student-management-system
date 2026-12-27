import { TestBed } from '@angular/core/testing';

import {
  provideHttpClient,
  HttpErrorResponse
} from '@angular/common/http';

import {
  provideHttpClientTesting,
  HttpTestingController
} from '@angular/common/http/testing';

import { StudentService } from './student';

import {
  Student,
  StudentRequest,
  DashboardResponse
} from '../models/student';

describe('StudentService', () => {

  let service: StudentService;
  let http: HttpTestingController;

  const api = 'http://localhost:8080/api/students';

  const request: StudentRequest = {
    fullName: 'Ananya Sharma',
    email: 'ananya@example.com',
    course: 'Computer Science',
    age: 21
  };

  const student: Student = {
    id: 1,
    ...request
  };

  beforeEach(() => {

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(StudentService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('should create the service', () => {
    expect(service).toBeTruthy();
  });

  it('should retrieve students', () => {

    service.getStudents().subscribe(result => {
      expect(result).toEqual([student]);
    });

    const req = http.expectOne(api);

    expect(req.request.method).toBe('GET');

    req.flush([student]);
  });

  it('should retrieve an empty student list', () => {

    service.getStudents().subscribe(result => {
      expect(result.length).toBe(0);
    });

    http.expectOne(api).flush([]);
  });

  it('should retrieve a student by ID', () => {

    service.getStudentById(1).subscribe(result => {
      expect(result).toEqual(student);
    });

    const req = http.expectOne(`${api}/1`);

    expect(req.request.method).toBe('GET');

    req.flush(student);
  });

  it('should create a student', () => {

    service.addStudent(request).subscribe(result => {
      expect(result.id).toBe(1);
    });

    const req = http.expectOne(api);

    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(request);

    req.flush(student, {
      status: 201,
      statusText: 'Created'
    });
  });

  it('should update a student', () => {

    const updated = {
      ...request,
      age: 22
    };

    service.updateStudent(1, updated).subscribe(result => {
      expect(result.age).toBe(22);
    });

    const req = http.expectOne(`${api}/1`);

    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(updated);

    req.flush({ id: 1, ...updated });
  });

  it('should delete a student', () => {

    service.deleteStudent(1).subscribe();

    const req = http.expectOne(`${api}/1`);

    expect(req.request.method).toBe('DELETE');

    req.flush(null, {
      status: 204,
      statusText: 'No Content'
    });
  });

  it('should search students using query parameters', () => {

    service.searchStudents('Ananya').subscribe(result => {
      expect(result.length).toBe(1);
    });

    const req = http.expectOne(
      request => request.url === `${api}/search`
    );

    expect(req.request.params.get('keyword')).toBe('Ananya');

    req.flush([student]);
  });

  it('should trim search keywords', () => {

    service.searchStudents('  Ananya  ').subscribe();

    const req = http.expectOne(
      request => request.url === `${api}/search`
    );

    expect(req.request.params.get('keyword')).toBe('Ananya');

    req.flush([student]);
  });

  it('should retrieve dashboard statistics', () => {

    const statistics: DashboardResponse = {
      totalStudents: 1,
      totalCourses: 1,
      averageAge: 21,
      courseDistribution: {
        'Computer Science': 1
      },
      ageDistribution: {
        '16-19': 0,
        '20-24': 1,
        '25+': 0
      }
    };

    service.getDashboardStatistics().subscribe(result => {
      expect(result).toEqual(statistics);
    });

    const req = http.expectOne(`${api}/dashboard`);

    expect(req.request.method).toBe('GET');

    req.flush(statistics);
  });

  it('should handle duplicate email errors', () => {

    service.addStudent(request).subscribe({
      next: () => fail('Expected conflict error'),
      error: error => {
        expect(error.status).toBe(409);
      }
    });

    http.expectOne(api).flush(
      { message: 'Email already exists.' },
      {
        status: 409,
        statusText: 'Conflict'
      }
    );
  });

  it('should return backend validation messages', () => {

    const error = new HttpErrorResponse({
      status: 400,
      error: {
        fieldErrors: {
          age: 'Invalid age.'
        }
      }
    });

    expect(service.getErrorMessage(error))
      .toBe('Invalid age.');
  });

  it('should handle unavailable backend', () => {

    const error = new HttpErrorResponse({
      status: 0
    });

    expect(service.getErrorMessage(error))
      .toContain('Cannot connect');
  });

  it('should handle missing students', () => {

    const error = new HttpErrorResponse({
      status: 404
    });

    expect(service.getErrorMessage(error))
      .toBe('Student record not found.');
  });
});
