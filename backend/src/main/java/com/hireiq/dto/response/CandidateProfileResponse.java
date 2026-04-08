package com.hireiq.dto.response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CandidateProfileResponse {
    private Long id;
    private Long userId;
    private String firstName;
    private String lastName;
    private String email;
    private String profileImageUrl;
    private String headline;
    private String currentEducation;
    private String university;
    private Integer graduationYear;
    private String experienceLevel;
    private String currentCompany;
    private Integer yearsOfExperience;
    private Double expectedSalary;
    private String preferredLocation;
    private String linkedinUrl;
    private String githubUrl;
    private String portfolioUrl;
    private String bio;
}