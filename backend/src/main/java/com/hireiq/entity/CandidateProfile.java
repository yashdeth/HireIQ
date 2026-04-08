package com.hireiq.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "candidate_profiles")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CandidateProfile extends BaseEntity {

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", unique = true, nullable = false)
    private User user;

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

    @Column(length = 2000)
    private String bio;
}