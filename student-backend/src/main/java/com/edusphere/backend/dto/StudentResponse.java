package com.edusphere.backend.dto;

public record StudentResponse(

    Long id,
    String fullName,
    String email,
    String course,
    Integer age

) {
}