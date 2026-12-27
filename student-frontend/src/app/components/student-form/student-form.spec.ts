import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NgForm } from '@angular/forms';
import { defer, of, throwError } from 'rxjs';

import { StudentForm } from './student-form';
import { StudentService } from '../../services/student';
import { NotificationService } from '../../services/notification';

describe('StudentForm', () => {

  let fixture: ComponentFixture<StudentForm>;
  let component: StudentForm;
  let service: jasmine.SpyObj<StudentService>;
  let notifications: jasmine.SpyObj<NotificationService>;

  beforeEach(async () => {

    service = jasmine.createSpyObj('StudentService', [
      'addStudent',
      'getErrorMessage'
    ]);
    notifications = jasmine.createSpyObj('NotificationService', ['show']);

    await TestBed.configureTestingModule({
      imports: [StudentForm],
      providers: [
        provideRouter([]),
        {
          provide: StudentService,
          useValue: service
        },
        {
          provide: NotificationService,
          useValue: notifications
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(StudentForm);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('should create the registration form', () => {
    expect(component).toBeTruthy();
  });

  it('should reject short names', () => {

    component.student.fullName = 'AB';

    expect(component.validName).toBeFalse();
  });

  it('should accept valid names', () => {

    component.student.fullName = 'Ananya Sharma';

    expect(component.validName).toBeTrue();
  });

  it('should reject fractional ages', () => {

    component.student.age = 20.5;

    expect(component.validAge).toBeFalse();
  });

  it('should reject underage students', () => {

    component.student.age = 15;

    expect(component.validAge).toBeFalse();
  });

  it('should accept valid ages', () => {

    component.student.age = 21;

    expect(component.validAge).toBeTrue();
  });

  it('should reject unknown courses', () => {

    component.student.course = 'Unknown';

    expect(component.validCourse).toBeFalse();
  });

  it('should submit valid student information', () => {

    const student = {
      fullName: 'Ananya Sharma',
      email: 'ananya@example.com',
      course: 'Computer Science',
      age: 21
    };

    component.student = { ...student };

    let requestExecuted = false;
    service.addStudent.and.returnValue(
      defer(() => {
        requestExecuted = true;
        return of({ id: 1, ...student });
      })
    );

    const form = {
      invalid: false,
      resetForm: jasmine.createSpy('resetForm')
    } as unknown as NgForm;

    component.addStudent(form);

    expect(requestExecuted).toBeTrue();
    expect(service.addStudent).toHaveBeenCalledWith(student);
    expect(component.student.fullName).toBe('');
    expect(notifications.show)
      .toHaveBeenCalledWith('Student added successfully!', 'success');
  });

  it('should preserve the form and report a failed save', () => {
    const student = {
      fullName: 'Ananya Sharma',
      email: 'ananya@example.com',
      course: 'Computer Science',
      age: 21
    };
    const form = {
      invalid: false,
      resetForm: jasmine.createSpy('resetForm')
    } as unknown as NgForm;

    component.student = { ...student };
    service.getErrorMessage.and.returnValue('Email already exists.');
    service.addStudent.and.returnValue(
      throwError(() => new Error('Conflict'))
    );

    component.addStudent(form);

    expect(component.student).toEqual(student);
    expect(component.successMessage).toBe('');
    expect(notifications.show)
      .toHaveBeenCalledWith('Email already exists.', 'error');
  });
});
