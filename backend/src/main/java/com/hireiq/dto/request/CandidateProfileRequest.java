package com.hireiq.dto.request;

import lombok.Data;

@Data
public class CandidateProfileRequest {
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