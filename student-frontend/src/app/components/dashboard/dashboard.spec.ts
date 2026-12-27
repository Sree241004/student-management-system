import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';

import { Dashboard } from './dashboard';
import { StudentService } from '../../services/student';

describe('Dashboard', () => {

  let fixture: ComponentFixture<Dashboard>;
  let component: Dashboard;
  let service: jasmine.SpyObj<StudentService>;

  beforeEach(async () => {

    service = jasmine.createSpyObj('StudentService', [
      'getDashboardStatistics',
      'getStudents',
      'getErrorMessage'
    ]);

    service.getDashboardStatistics.and.returnValue(of({
      totalStudents: 2,
      totalCourses: 1,
      averageAge: 21,
      courseDistribution: {
        'Computer Science': 2
      },
      ageDistribution: {
        '16-19': 0,
        '20-24': 2,
        '25+': 0
      }
    }));

    service.getStudents.and.returnValue(of([
      {
        id: 1,
        fullName: 'Ananya Sharma',
        email: 'ananya@example.com',
        course: 'Computer Science',
        age: 21
      }
    ]));

    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [
        provideRouter([]),
        {
          provide: StudentService,
          useValue: service
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Dashboard);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('should create the dashboard', () => {
    expect(component).toBeTruthy();
  });

  it('should load backend statistics', () => {
    expect(component.statistics().totalStudents).toBe(2);
  });

  it('should calculate course percentages', () => {
    expect(component.courseDistribution[0].percentage)
      .toBe(100);
  });

  it('should display recent students', () => {
    expect(component.recentStudents()[0].fullName)
      .toBe('Ananya Sharma');
  });

  it('should calculate age distribution', () => {
    expect(component.ageDistribution[1].count).toBe(2);
  });

  it('should handle API errors', () => {

    service.getDashboardStatistics.and.returnValue(
      throwError(() => new Error('Server unavailable'))
    );

    service.getErrorMessage.and.returnValue(
      'Cannot connect to server.'
    );

    component.loadDashboard();

    expect(component.error())
      .toBe('Cannot connect to server.');

    expect(component.loading()).toBeFalse();
  });
});
