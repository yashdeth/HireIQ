package com.hireiq.dto.response;

import com.hireiq.enums.EmploymentType;
import com.hireiq.enums.JobStatus;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class JobResponse {
    private Long id;
    private String title;
    private String description;
    private String location;
    private EmploymentType employmentType;
    private String experienceRequired;
    private BigDecimal salaryMin;
    private BigDecimal salaryMax;
    private String currency;
    private LocalDate applicationDeadline;
    private JobStatus status;
    private Integer openings;
    private Long recruiterId;
    private String recruiterName;
    private CompanyResponse company;
    private List<String> requiredSkills;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private Boolean bookmarked;
    private Long applicationCount;
}