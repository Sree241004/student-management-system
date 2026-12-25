import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private students: Student[] = [
    {
      id: 1,
      fullName: 'Ananya Sharma',
      email: 'ananya@example.com',
      course: 'Computer Science',
      age: 21
    },
    {
      id: 2,
      fullName: 'Rahul Kumar',
      email: 'rahul@example.com',
      course: 'Electronics',
      age: 22
    }
  ];

  private nextId = 3;

  getStudents(): Student[] {
    return this.students;
  }

  getStudentById(id: number): Student | undefined {
    return this.students.find(student => student.id === id);
  }

  addStudent(student: Student): void {
    this.students.push({
      ...student,
      id: this.nextId++
    });
  }

  updateStudent(student: Student): void {
    const index = this.students.findIndex(
      s => s.id === student.id
    );

    if (index !== -1) {
      this.students[index] = student;
    }
  }

  deleteStudent(id: number): void {
    this.students = this.students.filter(
      student => student.id !== id
    );
  }

  searchStudents(keyword: string): Student[] {
    const search = keyword.trim().toLowerCase();

    return this.students.filter(student =>
      student.fullName.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search) ||
      student.course.toLowerCase().includes(search)
    );
  }
}