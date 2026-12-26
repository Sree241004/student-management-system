package com.edusphere.app;

import org.springframework.context.annotation
        .AnnotationConfigApplicationContext;

import com.edusphere.config.AppConfig;
import com.edusphere.model.Student;
import com.edusphere.service.StudentService;

public class StudentApplication {

    private static int passed = 0;
    private static int failed = 0;

    public static void main(String[] args) {

        try (AnnotationConfigApplicationContext context =
                new AnnotationConfigApplicationContext(
                    AppConfig.class)) {

            StudentService service =
                    context.getBean(StudentService.class);

            System.out.println("==============================");
            System.out.println("EduSphere - Core Spring Testing");
            System.out.println("==============================");

            // 1. Dependency Injection

            check("Spring bean available", service != null);

            check("Singleton bean",
                service == context.getBean(StudentService.class));

            // 2. Create Students

            Student student1 = service.addStudent(
                new Student(
                    0,
                    "Ananya Sharma",
                    "ananya@example.com",
                    "Computer Science",
                    21
                )
            );

            Student student2 = service.addStudent(
                new Student(
                    0,
                    "Rahul Kumar",
                    "rahul@example.com",
                    "Electronics",
                    22
                )
            );

            check("Register first student",
                student1.getId() == 1);

            check("Register second student",
                student2.getId() == 2);

            check("Unique student IDs",
                student1.getId() != student2.getId());

            // 3. Read Students

            check("Retrieve all students",
                service.getAllStudents().size() == 2);

            check("Retrieve student by ID",
                service.getStudentById(1).isPresent());

            check("Search nonexistent student",
                service.getStudentById(999).isEmpty());

            // 4. Update Student

            service.updateStudent(
                new Student(
                    1,
                    "Ananya Sharma",
                    "ananya@example.com",
                    "Information Technology",
                    23
                )
            );

            Student updatedStudent =
                service.getStudentById(1).orElseThrow();

            check("Update student age",
                updatedStudent.getAge() == 23);

            check("Update student course",
                updatedStudent.getCourse()
                    .equals("Information Technology"));

            // 5. Delete Student

            check("Delete existing student",
                service.deleteStudent(2));

            check("Deleted student no longer exists",
                service.getStudentById(2).isEmpty());

            check("Delete nonexistent student",
                !service.deleteStudent(999));

            // 6. Validation Testing

            expectInvalid("Empty name", () ->
                service.addStudent(new Student(
                    0, "", "test@example.com",
                    "Computer Science", 20)));

            expectInvalid("Short name", () ->
                service.addStudent(new Student(
                    0, "AB", "test@example.com",
                    "Computer Science", 20)));

            expectInvalid("Invalid email", () ->
                service.addStudent(new Student(
                    0, "Test Student", "invalid-email",
                    "Computer Science", 20)));

            expectInvalid("Invalid course", () ->
                service.addStudent(new Student(
                    0, "Test Student", "test@example.com",
                    "Unknown Course", 20)));

            expectInvalid("Age below minimum", () ->
                service.addStudent(new Student(
                    0, "Test Student", "test@example.com",
                    "Computer Science", 15)));

            expectInvalid("Age above maximum", () ->
                service.addStudent(new Student(
                    0, "Test Student", "test@example.com",
                    "Computer Science", 101)));

            expectInvalid("Null student", () ->
                service.addStudent(null));

            expectInvalid("Update nonexistent student", () ->
                service.updateStudent(new Student(
                    999, "Test Student", "test@example.com",
                    "Computer Science", 20)));

            expectInvalid("Invalid update", () ->
                service.updateStudent(new Student(
                    1, "", "test@example.com",
                    "Computer Science", 20)));

            check("Invalid records not stored",
                service.getAllStudents().size() == 1);

            // 7. Boundary Value Testing

            Student minimumAgeStudent =
                service.addStudent(new Student(
                    0, "Minimum Age", "min@example.com",
                    "Computer Science", 16));

            check("Minimum valid age",
                minimumAgeStudent.getAge() == 16);

            Student maximumAgeStudent =
                service.addStudent(new Student(
                    0, "Maximum Age", "max@example.com",
                    "Computer Science", 100));

            check("Maximum valid age",
                maximumAgeStudent.getAge() == 100);

            // 8. Data Normalization

            Student trimmedStudent =
                service.addStudent(new Student(
                    0, "  Meera Reddy  ",
                    "  meera@example.com  ",
                    "Computer Science", 21));

            check("Name trimming",
                trimmedStudent.getFullName()
                    .equals("Meera Reddy"));

            check("Email trimming",
                trimmedStudent.getEmail()
                    .equals("meera@example.com"));

            // Final Results

            System.out.println("\n==============================");
            System.out.println("FINAL TEST RESULTS");
            System.out.println("==============================");

            System.out.println("Total Tests: " + (passed + failed));
            System.out.println("Passed: " + passed);
            System.out.println("Failed: " + failed);

            System.out.println("\nFinal Student Records:");

            service.getAllStudents()
                   .forEach(System.out::println);

            if (failed == 0) {
                System.out.println("\nALL TESTS PASSED!");
            } else {
                System.out.println("\nSOME TESTS FAILED!");
            }
        }

        if (failed > 0) {
            throw new AssertionError("Core Spring tests failed.");
        }
    }

    private static void check(String testName,
                              boolean condition) {

        if (condition) {
            passed++;
            System.out.println("[PASS] " + testName);
        } else {
            failed++;
            System.out.println("[FAIL] " + testName);
        }
    }

    private static void expectInvalid(String testName,
                                      Runnable operation) {

        try {
            operation.run();
            check(testName, false);

        } catch (IllegalArgumentException exception) {
            check(testName, true);
        }
    }
}