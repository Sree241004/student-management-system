import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { StudentList } from './student-list';
import { StudentService } from '../../services/student';
import { NotificationService } from '../../services/notification';

describe('StudentList', () => {

  let fixture: ComponentFixture<StudentList>;
  let component: StudentList;
  let service: jasmine.SpyObj<StudentService>;

  const records = [
    {
      id: 1,
      fullName: 'Rahul Kumar',
      email: 'rahul@example.com',
      course: 'Electronics',
      age: 22
    },
    {
      id: 2,
      fullName: 'Ananya Sharma',
      email: 'ananya@example.com',
      course: 'Computer Science',
      age: 21
    }
  ];

  beforeEach(async () => {

    service = jasmine.createSpyObj('StudentService', [
      'getStudents',
      'searchStudents',
      'updateStudent',
      'deleteStudent',
      'getErrorMessage'
    ]);

    service.getStudents.and.returnValue(of(records));

    await TestBed.configureTestingModule({
      imports: [StudentList],
      providers: [
        provideRouter([]),
        {
          provide: StudentService,
          useValue: service
        },
        {
          provide: NotificationService,
          useValue: jasmine.createSpyObj(
            'NotificationService',
            ['show']
          )
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(StudentList);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('should create the student directory', () => {
    expect(component).toBeTruthy();
  });

  it('should load student records', () => {
    expect(component.students().length).toBe(2);
  });

  it('should filter students by course', () => {

    component.courseFilter = 'Electronics';

    expect(component.visibleStudents.length).toBe(1);
  });

  it('should sort students by name', () => {

    component.sortBy = 'name';

    expect(component.visibleStudents[0].fullName)
      .toBe('Ananya Sharma');
  });

  it('should sort students by age', () => {

    component.sortBy = 'age';

    expect(component.visibleStudents[0].age).toBe(21);
  });

  it('should open student details', () => {

    component.viewStudent(records[0]);

    expect(component.selectedStudent()).toEqual(records[0]);
  });

  it('should create an independent editing copy', () => {

    component.editStudent(records[0]);

    component.editingStudent!.fullName = 'Updated Name';

    expect(records[0].fullName).toBe('Rahul Kumar');
  });

  it('should cancel editing', () => {

    component.editStudent(records[0]);
    component.cancelEdit();

    expect(component.editingStudent).toBeNull();
  });

  it('should delete a confirmed student', () => {

    spyOn(window, 'confirm').and.returnValue(true);

    service.deleteStudent.and.returnValue(of(undefined));

    component.deleteStudent(records[0]);

    expect(service.deleteStudent).toHaveBeenCalledWith(1);
  });

  it('should not delete when confirmation is cancelled', () => {

    spyOn(window, 'confirm').and.returnValue(false);

    component.deleteStudent(records[0]);

    expect(service.deleteStudent).not.toHaveBeenCalled();
  });
});
