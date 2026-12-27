package com.edusphere.backend.controller;

import java.net.URI;
import java.util.List;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.edusphere.backend.dto.StudentRequest;
import com.edusphere.backend.dto.StudentResponse;
import com.edusphere.backend.dto.DashboardResponse;
import com.edusphere.backend.service.StudentService;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service) {

        this.service = service;
    }

    @PostMapping
    public ResponseEntity<StudentResponse> createStudent(
            @Valid @RequestBody StudentRequest request) {

        StudentResponse student =
            service.createStudent(request);

        URI location = URI.create(
            "/api/students/" + student.id()
        );

        return ResponseEntity
            .created(location)
            .body(student);
    }

    @GetMapping
    public ResponseEntity<List<StudentResponse>> getStudents() {

        return ResponseEntity.ok(
            service.getAllStudents()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<StudentResponse> getStudent(
            @PathVariable Long id) {

        return ResponseEntity.ok(
            service.getStudentById(id)
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<StudentResponse> updateStudent(
            @PathVariable Long id,
            @Valid @RequestBody StudentRequest request) {

        return ResponseEntity.ok(
            service.updateStudent(id, request)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(
            @PathVariable Long id) {

        service.deleteStudent(id);

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/search")
    public ResponseEntity<List<StudentResponse>> searchStudents(
            @RequestParam(defaultValue = "") String keyword) {

        return ResponseEntity.ok(
            service.searchStudents(keyword)
        );
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardResponse> getDashboard() {

        return ResponseEntity.ok(
            service.getDashboardStatistics()
        );
    }
}