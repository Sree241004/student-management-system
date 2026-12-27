import { Injectable, inject } from '@angular/core';

import {
  HttpClient,
  HttpErrorResponse,
  HttpParams
} from '@angular/common/http';

import { Observable } from 'rxjs';

import {
  Student,
  StudentRequest,
  DashboardResponse
} from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    'http://localhost:8080/api/students';

  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl);
  }

  getStudentById(id: number): Observable<Student> {
    return this.http.get<Student>(
      `${this.apiUrl}/${id}`
    );
  }

  addStudent(student: StudentRequest): Observable<Student> {
    return this.http.post<Student>(
      this.apiUrl,
      student
    );
  }

  updateStudent(
    id: number,
    student: StudentRequest
  ): Observable<Student> {
    return this.http.put<Student>(
      `${this.apiUrl}/${id}`,
      student
    );
  }

  deleteStudent(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }

  searchStudents(keyword: string): Observable<Student[]> {
    const params = new HttpParams()
      .set('keyword', keyword.trim());

    return this.http.get<Student[]>(
      `${this.apiUrl}/search`,
      { params }
    );
  }

  getDashboardStatistics(): Observable<DashboardResponse> {
    return this.http.get<DashboardResponse>(
      `${this.apiUrl}/dashboard`
    );
  }

  getErrorMessage(error: unknown): string {

    if (!(error instanceof HttpErrorResponse)) {
      return 'An unexpected error occurred.';
    }

    if (error.status === 0) {
      return 'Cannot connect to the server. Please check whether the backend is running.';
    }

    const fieldErrors = error.error?.fieldErrors;

    if (fieldErrors && typeof fieldErrors === 'object') {
      const messages = Object.values(fieldErrors);

      if (messages.length > 0) {
        return messages.join(' ');
      }
    }

    if (typeof error.error?.message === 'string') {
      return error.error.message;
    }

    switch (error.status) {
      case 400:
        return 'Please check the entered information.';
      case 404:
        return 'Student record not found.';
      case 409:
        return 'This record conflicts with an existing student.';
      default:
        return 'Something went wrong. Please try again.';
    }
  }
}
