package com.edusphere.service;

import java.util.List;
import java.util.Optional;

import com.edusphere.model.Student;
import com.edusphere.repository.StudentRepository;

public class StudentService {

    private final StudentRepository repository;

    private final List<String> availableCourses = List.of(
        "Computer Science",
        "Information Technology",
        "Electronics",
        "Electrical Engineering",
        "Mechanical Engineering",
        "Civil Engineering"
    );

    public StudentService(StudentRepository repository) {

        this.repository = repository;
    }

    public Student addStudent(Student student) {

        validateStudent(student);

        student.setId(0);

        return repository.save(student);
    }

    public List<Student> getAllStudents() {

        return repository.findAll();
    }

    public Optional<Student> getStudentById(int id) {

        return repository.findById(id);
    }

    public Student updateStudent(Student student) {

        validateStudent(student);

        if (student.getId() <= 0 ||
                repository.findById(student.getId()).isEmpty()) {

            throw new IllegalArgumentException(
                "Student not found with ID: " + student.getId()
            );
        }

        return repository.save(student);
    }

    public boolean deleteStudent(int id) {

        return repository.deleteById(id);
    }

    private void validateStudent(Student student) {

        if (student == null) {

            throw new IllegalArgumentException(
                "Student details cannot be null."
            );
        }

        if (student.getFullName() == null ||
                student.getFullName().trim().length() < 3) {

            throw new IllegalArgumentException(
                "Full name must contain at least 3 characters."
            );
        }

        if (student.getEmail() == null ||
                !student.getEmail().trim().matches(
                    "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"
                )) {

            throw new IllegalArgumentException(
                "Please enter a valid email address."
            );
        }

        if (student.getCourse() == null ||
                !availableCourses.contains(student.getCourse())) {

            throw new IllegalArgumentException(
                "Please select a valid course."
            );
        }

        if (student.getAge() < 16 || student.getAge() > 100) {

            throw new IllegalArgumentException(
                "Age must be between 16 and 100."
            );
        }

        student.setFullName(student.getFullName().trim());
        student.setEmail(student.getEmail().trim());
    }
}