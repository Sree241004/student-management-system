package com.edusphere.repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import com.edusphere.model.Student;

public class InMemoryStudentRepository
        implements StudentRepository {

    private final List<Student> students = new ArrayList<>();

    private int nextId = 1;

    @Override
    public Student save(Student student) {

        if (student.getId() == 0) {

            student.setId(nextId++);
            students.add(student);

        } else {

            for (int i = 0; i < students.size(); i++) {

                if (students.get(i).getId() == student.getId()) {

                    students.set(i, student);
                    return student;
                }
            }

            throw new IllegalArgumentException(
                "Student not found with ID: " + student.getId()
            );
        }

        return student;
    }

    @Override
    public List<Student> findAll() {

        return new ArrayList<>(students);
    }

    @Override
    public Optional<Student> findById(int id) {

        return students.stream()
                .filter(student -> student.getId() == id)
                .findFirst();
    }

    @Override
    public boolean deleteById(int id) {

        return students.removeIf(
            student -> student.getId() == id
        );
    }
}