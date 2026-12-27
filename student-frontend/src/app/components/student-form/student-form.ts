import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { finalize } from 'rxjs';
import { StudentService } from '../../services/student';
import { NotificationService } from '../../services/notification';

@Component({
  selector: 'app-student-form',
  imports: [FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {

  courses: string[] = [
    'Computer Science',
    'Information Technology',
    'Electronics',
    'Electrical Engineering',
    'Mechanical Engineering',
    'Civil Engineering'
  ];

  student = {
    fullName: '',
    email: '',
    course: '',
    age: null as number | null
  };

  successMessage = '';
  saving = false;

  constructor(
    private readonly studentService: StudentService,
    private readonly notifications: NotificationService
  ) {}

  get validName(): boolean {
    return this.student.fullName.trim().length >= 3;
  }

  get validCourse(): boolean {
    return this.courses.includes(this.student.course);
  }

  get validAge(): boolean {
    const age = this.student.age;

    return age !== null &&
      Number.isInteger(age) &&
      age >= 16 &&
      age <= 100;
  }

  addStudent(form: NgForm): void {

    if (
      form.invalid ||
      !this.validName ||
      !this.validAge ||
      !this.validCourse ||
      this.student.age === null ||
      this.saving
    ) {
      form.control.markAllAsTouched();
      return;
    }

    this.successMessage = '';
    this.saving = true;

    this.studentService.addStudent({
      fullName: this.student.fullName.trim(),
      email: this.student.email.trim(),
      course: this.student.course,
      age: this.student.age
    })
    .pipe(finalize(() => this.saving = false))
    .subscribe({
      next: () => {
        this.resetForm(form);
        this.successMessage = 'Student added successfully!';
        this.notifications.show(this.successMessage, 'success');
      },
      error: error => {
        this.notifications.show(
          this.studentService.getErrorMessage(error),
          'error'
        );
      }
    });
  }

  resetForm(form: NgForm): void {

    this.student = {
      fullName: '',
      email: '',
      course: '',
      age: null
    };

    form.resetForm(this.student);
    this.successMessage = '';
  }
}