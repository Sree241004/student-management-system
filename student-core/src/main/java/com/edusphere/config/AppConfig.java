package com.edusphere.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.edusphere.repository.StudentRepository;
import com.edusphere.repository.InMemoryStudentRepository;
import com.edusphere.service.StudentService;

@Configuration
public class AppConfig {

    @Bean
    public StudentRepository studentRepository() {

        return new InMemoryStudentRepository();
    }

    @Bean
    public StudentService studentService(
            StudentRepository repository) {

        return new StudentService(repository);
    }
}