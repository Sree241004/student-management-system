import {
  Component,
  OnInit,
  OnDestroy,
  inject,
  signal
} from '@angular/core';

import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize, Subscription } from 'rxjs';

import { StudentService } from '../../services/student';
import { NotificationService } from '../../services/notification';

import {
  Student,
  StudentRequest,
  COURSES
} from '../../models/student';

@Component({
  selector: 'app-student-list',
  imports: [FormsModule, RouterLink],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit, OnDestroy {

  private readonly service = inject(StudentService);
  private readonly notifications = inject(NotificationService);

  readonly courses = COURSES;

  readonly students = signal<Student[]>([]);
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly error = signal('');
  readonly editError = signal('');

  readonly selectedStudent = signal<Student | null>(null);
  readonly deletingId = signal<number | null>(null);

  editingStudent: Student | null = null;

  searchTerm = '';
  courseFilter = '';
  sortBy = 'id';

  private searchTimer?: ReturnType<typeof setTimeout>;
  private listRequest?: Subscription;

  ngOnInit(): void {
    this.loadStudents();
  }

  ngOnDestroy(): void {
    clearTimeout(this.searchTimer);
    this.listRequest?.unsubscribe();
  }

  loadStudents(): void {

    this.listRequest?.unsubscribe();

    this.loading.set(true);
    this.error.set('');

    const request = this.searchTerm.trim()
      ? this.service.searchStudents(this.searchTerm)
      : this.service.getStudents();

    this.listRequest = request
      .pipe(
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: students => {
          this.students.set(students);
        },
        error: error => {
          this.error.set(
            this.service.getErrorMessage(error)
          );
        }
      });
  }

  onSearchChange(): void {

    clearTimeout(this.searchTimer);

    this.searchTimer = setTimeout(() => {
      this.loadStudents();
    }, 300);
  }

  clearFilters(): void {

    clearTimeout(this.searchTimer);

    this.searchTerm = '';
    this.courseFilter = '';
    this.sortBy = 'id';

    this.loadStudents();
  }

  get visibleStudents(): Student[] {

    const records = this.students()
      .filter(student =>
        !this.courseFilter ||
        student.course === this.courseFilter
      );

    return records.sort((a, b) => {

      switch (this.sortBy) {

        case 'name':
          return a.fullName.localeCompare(b.fullName);

        case 'age':
          return a.age - b.age;

        case 'newest':
          return b.id - a.id;

        default:
          return a.id - b.id;
      }
    });
  }

  viewStudent(student: Student): void {

    if (this.saving()) {
      return;
    }

    this.editingStudent = null;
    this.selectedStudent.set(student);
  }

  closeDetails(): void {
    this.selectedStudent.set(null);
  }

  editStudent(student: Student): void {

    if (this.saving()) {
      return;
    }

    this.selectedStudent.set(null);
    this.editError.set('');
    this.editingStudent = { ...student };
  }

  cancelEdit(): void {

    if (!this.saving()) {
      this.editingStudent = null;
      this.editError.set('');
    }
  }

  get validName(): boolean {

    const length =
      this.editingStudent?.fullName.trim().length ?? 0;

    return length >= 3 && length <= 100;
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

  saveStudent(form: NgForm): void {

    const student = this.editingStudent;

    if (this.saving() || !student) {
      return;
    }

    if (
      form.invalid ||
      !this.validName ||
      !this.validCourse ||
      !this.validAge
    ) {
      form.control.markAllAsTouched();
      return;
    }

    const request: StudentRequest = {
      fullName: student.fullName.trim(),
      email: student.email.trim(),
      course: student.course,
      age: student.age
    };

    this.saving.set(true);
    this.editError.set('');

    this.service.updateStudent(student.id, request)
      .pipe(
        finalize(() => this.saving.set(false))
      )
      .subscribe({
        next: updated => {

          this.editingStudent = null;

          this.notifications.show(
            `${updated.fullName}'s record updated successfully.`
          );

          this.loadStudents();
        },
        error: error => {

          const message = this.service.getErrorMessage(error);

          this.editError.set(message);
          this.notifications.show(message, 'error');
        }
      });
  }

  deleteStudent(student: Student): void {

    if (this.deletingId() !== null || this.saving()) {
      return;
    }

    const confirmed = window.confirm(
      `Delete ${student.fullName}'s record permanently?`
    );

    if (!confirmed) {
      return;
    }

    this.deletingId.set(student.id);

    this.service.deleteStudent(student.id)
      .pipe(
        finalize(() => this.deletingId.set(null))
      )
      .subscribe({
        next: () => {

          if (this.selectedStudent()?.id === student.id) {
            this.selectedStudent.set(null);
          }

          if (this.editingStudent?.id === student.id) {
            this.editingStudent = null;
          }

          this.notifications.show(
            'Student record deleted successfully.'
          );

          this.loadStudents();
        },
        error: error => {

          this.notifications.show(
            this.service.getErrorMessage(error),
            'error'
          );
        }
      });
  }

  initials(name: string): string {
    return name.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(part => part.charAt(0))
      .join('')
      .toUpperCase();
  }
}
