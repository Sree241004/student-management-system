package com.edusphere.backend.exception;

public class DuplicateEmailException
        extends RuntimeException {

    public DuplicateEmailException(String email) {

        super("A student with this email already exists: "
              + email);
    }
}