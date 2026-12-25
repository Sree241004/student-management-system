import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { StudentService } from '../../services/student';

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
    id: 0,
    fullName: '',
    email: '',
    course: '',
    age: null as number | null
  };

  successMessage = '';

  constructor(private studentService: StudentService) {}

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
      this.student.age === null
    ) {
      form.control.markAllAsTouched();
      return;
    }

    this.studentService.addStudent({
      id: 0,
      fullName: this.student.fullName.trim(),
      email: this.student.email.trim(),
      course: this.student.course,
      age: this.student.age
    });

    this.resetForm(form);
    this.successMessage = 'Student added successfully!';
  }

  resetForm(form: NgForm): void {

    this.student = {
      id: 0,
      fullName: '',
      email: '',
      course: '',
      age: null
    };

    form.resetForm(this.student);
    this.successMessage = '';
  }
}