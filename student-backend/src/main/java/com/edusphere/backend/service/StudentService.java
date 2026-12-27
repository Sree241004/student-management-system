package com.edusphere.backend.service;

import java.util.List;
import java.util.Map;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.edusphere.backend.dto.StudentRequest;
import com.edusphere.backend.dto.StudentResponse;
import com.edusphere.backend.dto.DashboardResponse;
import com.edusphere.backend.entity.Student;
import com.edusphere.backend.exception.StudentNotFoundException;
import com.edusphere.backend.exception.DuplicateEmailException;
import com.edusphere.backend.exception.InvalidStudentException;
import com.edusphere.backend.mapper.StudentMapper;
import com.edusphere.backend.repository.StudentRepository;

@Service
@Transactional(readOnly = true)
public class StudentService {

    private final StudentRepository repository;
    private final StudentMapper mapper;

    private static final List<String> COURSES = List.of(
        "Computer Science",
        "Information Technology",
        "Electronics",
        "Electrical Engineering",
        "Mechanical Engineering",
        "Civil Engineering"
    );

    public StudentService(
            StudentRepository repository,
            StudentMapper mapper) {

        this.repository = repository;
        this.mapper = mapper;
    }

    @Transactional
    public StudentResponse createStudent(
            StudentRequest request) {

        validateStudent(request);

        String email = request.email()
                              .trim()
                              .toLowerCase(Locale.ROOT);

        if (repository.existsByEmailIgnoreCase(email)) {

            throw new DuplicateEmailException(email);
        }

        Student student = mapper.toEntity(request);

        Student savedStudent =
            repository.saveAndFlush(student);

        return mapper.toResponse(savedStudent);
    }

    public List<StudentResponse> getAllStudents() {

        return repository.findAllByOrderByIdAsc()
                         .stream()
                         .map(mapper::toResponse)
                         .toList();
    }

    public StudentResponse getStudentById(Long id) {

        return mapper.toResponse(findStudent(id));
    }

    @Transactional
    public StudentResponse updateStudent(
            Long id,
            StudentRequest request) {

        Student student = findStudent(id);

        validateStudent(request);

        String email = request.email()
                              .trim()
                              .toLowerCase(Locale.ROOT);

        if (repository.existsByEmailIgnoreCaseAndIdNot(
                email, id)) {

            throw new DuplicateEmailException(email);
        }

        mapper.updateEntity(student, request);

        return mapper.toResponse(
            repository.saveAndFlush(student)
        );
    }

    @Transactional
    public void deleteStudent(Long id) {

        Student student = findStudent(id);

        repository.delete(student);
    }

    public List<StudentResponse> searchStudents(
            String keyword) {

        String query = keyword.trim()
                              .toLowerCase(Locale.ROOT);

        return repository.findAllByOrderByIdAsc()
                         .stream()
                         .filter(student ->
                             student.getFullName()
                                    .toLowerCase(Locale.ROOT)
                                    .contains(query)
                             ||
                             student.getEmail()
                                    .toLowerCase(Locale.ROOT)
                                    .contains(query)
                             ||
                             student.getCourse()
                                    .toLowerCase(Locale.ROOT)
                                    .contains(query)
                         )
                         .map(mapper::toResponse)
                         .toList();
    }

    public DashboardResponse getDashboardStatistics() {

        List<Student> students = repository.findAll();

        long totalStudents = students.size();

        long totalCourses = students.stream()
                                    .map(Student::getCourse)
                                    .distinct()
                                    .count();

        double averageAge = students.stream()
                                    .mapToInt(Student::getAge)
                                    .average()
                                    .orElse(0);

        Map<String, Long> courseDistribution =
            students.stream()
                    .collect(Collectors.groupingBy(
                        Student::getCourse,
                        LinkedHashMap::new,
                        Collectors.counting()
                    ));

        Map<String, Long> ageDistribution =
            new LinkedHashMap<>();

        ageDistribution.put(
            "16-19",
            students.stream()
                    .filter(s -> s.getAge() <= 19)
                    .count()
        );

        ageDistribution.put(
            "20-24",
            students.stream()
                    .filter(s ->
                        s.getAge() >= 20 &&
                        s.getAge() <= 24
                    )
                    .count()
        );

        ageDistribution.put(
            "25+",
            students.stream()
                    .filter(s -> s.getAge() >= 25)
                    .count()
        );

        return new DashboardResponse(
            totalStudents,
            totalCourses,
            Math.round(averageAge * 10.0) / 10.0,
            courseDistribution,
            ageDistribution
        );
    }

    private Student findStudent(Long id) {

        return repository.findById(id)
                         .orElseThrow(() ->
                             new StudentNotFoundException(id)
                         );
    }

    private void validateStudent(StudentRequest request) {

        if (request == null) {

            throw new InvalidStudentException(
                "Student details are required."
            );
        }

        if (request.fullName() == null ||
            request.fullName().trim().length() < 3 ||
            request.fullName().trim().length() > 100) {

            throw new InvalidStudentException(
                "Name must contain 3 to 100 characters."
            );
        }

        if (request.email() == null ||
            request.email().trim().length() > 150 ||
            !request.email().trim().matches(
                "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")) {

            throw new InvalidStudentException(
                "Enter a valid email address."
            );
        }

        if (request.course() == null ||
            !COURSES.contains(request.course().trim())) {

            throw new InvalidStudentException(
                "Please select a valid course."
            );
        }

        if (request.age() == null ||
            request.age() < 16 ||
            request.age() > 100) {

            throw new InvalidStudentException(
                "Age must be between 16 and 100."
            );
        }
    }
}