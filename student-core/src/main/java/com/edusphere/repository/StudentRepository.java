package com.edusphere.repository;

import java.util.List;
import java.util.Optional;
import com.edusphere.model.Student;

public interface StudentRepository {

    Student save(Student student);

    List<Student> findAll();

    Optional<Student> findById(int id);

    boolean deleteById(int id);
}