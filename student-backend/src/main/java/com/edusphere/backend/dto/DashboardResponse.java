package com.edusphere.backend.dto;

import java.util.Map;

public record DashboardResponse(

    long totalStudents,
    long totalCourses,
    double averageAge,
    Map<String, Long> courseDistribution,
    Map<String, Long> ageDistribution

) {
}