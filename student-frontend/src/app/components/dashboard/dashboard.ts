import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  constructor(private studentService: StudentService) {}

  get totalStudents(): number {
    return this.studentService.getStudents().length;
  }

  get totalCourses(): number {

    const students =
      this.studentService.getStudents();

    const courses =
      students.map(student => student.course);

    return new Set(courses).size;
  }

  get averageAge(): number {

    const students =
      this.studentService.getStudents();

    if (students.length === 0) {
      return 0;
    }

    const totalAge = students.reduce(
      (total, student) => total + student.age,
      0
    );

    return totalAge / students.length;
  }

}