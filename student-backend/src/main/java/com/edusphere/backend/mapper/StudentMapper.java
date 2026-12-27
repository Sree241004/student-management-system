package com.edusphere.backend.mapper;

import java.util.Locale;

import org.springframework.stereotype.Component;

import com.edusphere.backend.dto.StudentRequest;
import com.edusphere.backend.dto.StudentResponse;
import com.edusphere.backend.entity.Student;

@Component
public class StudentMapper {

    public Student toEntity(StudentRequest request) {

        Student student = new Student();

        updateEntity(student, request);

        return student;
    }

    public StudentResponse toResponse(Student student) {

        return new StudentResponse(
            student.getId(),
            student.getFullName(),
            student.getEmail(),
            student.getCourse(),
            student.getAge()
        );
    }

    public void updateEntity(
            Student student,
            StudentRequest request) {

        student.setFullName(
            request.fullName().trim()
        );

        student.setEmail(
            request.email().trim()
                   .toLowerCase(Locale.ROOT)
        );

        student.setCourse(
            request.course().trim()
        );

        student.setAge(request.age());
    }
}