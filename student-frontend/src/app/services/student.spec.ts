import { TestBed } from '@angular/core/testing';
import { StudentService } from './student';
import { Student } from '../models/student';

describe('StudentService', () => {

  let service: StudentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudentService);
  });

  const testStudent: Student = {
    id: 0,
    fullName: 'Sneha Reddy',
    email: 'sneha@example.com',
    course: 'Information Technology',
    age: 21
  };

  it('should create the service', () => {
    expect(service).toBeTruthy();
  });

  it('should return initial student records', () => {
    expect(service.getStudents().length).toBe(2);
  });

  it('should add a new student', () => {

    const initialCount = service.getStudents().length;

    service.addStudent(testStudent);

    expect(service.getStudents().length)
      .toBe(initialCount + 1);

    expect(
      service.getStudents().some(
        student => student.email === testStudent.email
      )
    ).toBeTrue();

  });

  it('should generate a unique student ID', () => {

    service.addStudent(testStudent);
    service.addStudent(testStudent);

    const ids = service.getStudents().map(
      student => student.id
    );

    expect(new Set(ids).size).toBe(ids.length);

  });

  it('should retrieve a student by ID', () => {

    const student = service.getStudentById(1);

    expect(student).toBeDefined();
    expect(student?.fullName).toBe('Ananya Sharma');

  });

  it('should return undefined for an invalid ID', () => {

    expect(service.getStudentById(999))
      .toBeUndefined();

  });

  it('should update student details', () => {

    const student = service.getStudentById(1)!;

    service.updateStudent({
      ...student,
      age: 23
    });

    expect(service.getStudentById(1)?.age)
      .toBe(23);

  });

  it('should delete a student', () => {

    service.deleteStudent(1);

    expect(service.getStudentById(1))
      .toBeUndefined();

    expect(service.getStudents().length)
      .toBe(1);

  });

  it('should search students by name', () => {

    const results = service.searchStudents('Ananya');

    expect(results.length).toBe(1);
    expect(results[0].fullName).toBe('Ananya Sharma');

  });

  it('should search students by email', () => {

    const results = service.searchStudents(
      'rahul@example.com'
    );

    expect(results.length).toBe(1);
    expect(results[0].fullName).toBe('Rahul Kumar');

  });

  it('should search students by course', () => {

    const results = service.searchStudents(
      'Computer Science'
    );

    expect(results.length).toBe(1);

  });

  it('should perform case-insensitive search', () => {

    expect(service.searchStudents('ANANYA').length)
      .toBe(1);

  });

  it('should ignore surrounding search spaces', () => {

    expect(service.searchStudents('  Ananya  ').length)
      .toBe(1);

  });

  it('should return an empty array for no matches', () => {

    expect(service.searchStudents('xyz123'))
      .toEqual([]);

  });

  it('should return all students for empty search', () => {

    expect(service.searchStudents('').length)
      .toBe(service.getStudents().length);

  });

});