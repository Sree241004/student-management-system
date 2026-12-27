package com.edusphere.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.edusphere.backend.entity.Student;

@Repository
public interface StudentRepository
        extends JpaRepository<Student, Long> {

    boolean existsByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCaseAndIdNot(
        String email, Long id
    );

    List<Student> findAllByOrderByIdAsc();
}