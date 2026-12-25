import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { StudentService } from '../../services/student';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-list',
  imports: [FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {

  searchTerm = '';
  successMessage = '';

  courses: string[] = [
    'Computer Science',
    'Information Technology',
    'Electronics',
    'Electrical Engineering',
    'Mechanical Engineering',
    'Civil Engineering'
  ];

  selectedStudent: Student | undefined;
  editingStudent: Student | null = null;

  constructor(private studentService: StudentService) {}

  get students(): Student[] {
    return this.studentService.searchStudents(
      this.searchTerm
    );
  }

  get totalStudents(): number {
    return this.studentService.getStudents().length;
  }

  get validName(): boolean {
    return (this.editingStudent?.fullName.trim().length ?? 0) >= 3;
  }

  get validCourse(): boolean {
    return this.courses.includes(
      this.editingStudent?.course ?? ''
    );
  }

  get validAge(): boolean {
    const age = this.editingStudent?.age;

    return typeof age === 'number' &&
      Number.isInteger(age) &&
      age >= 16 &&
      age <= 100;
  }

  clearSearch(): void {
    this.searchTerm = '';
  }

  viewStudent(id: number): void {
    this.cancelEdit();

    this.selectedStudent =
      this.studentService.getStudentById(id);
  }

  closeDetails(): void {
    this.selectedStudent = undefined;
  }

  editStudent(student: Student): void {
    this.editingStudent = { ...student };
    this.successMessage = '';
    this.closeDetails();
  }

  saveStudent(form: NgForm): void {

    if (
      !this.editingStudent ||
      form.invalid ||
      !this.validName ||
      !this.validCourse ||
      !this.validAge
    ) {
      form.control.markAllAsTouched();
      return;
    }

    this.studentService.updateStudent({
      ...this.editingStudent,
      fullName: this.editingStudent.fullName.trim(),
      email: this.editingStudent.email.trim()
    });

    this.editingStudent = null;
    this.closeDetails();

    this.successMessage =
      'Student updated successfully!';
  }

  cancelEdit(): void {
    this.editingStudent = null;
  }

  deleteStudent(id: number): void {

    const confirmed = confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmed) {

      this.studentService.deleteStudent(id);

      if (this.selectedStudent?.id === id) {
        this.closeDetails();
      }

      if (this.editingStudent?.id === id) {
        this.cancelEdit();
      }

      this.successMessage =
        'Student deleted successfully!';
    }
  }
}