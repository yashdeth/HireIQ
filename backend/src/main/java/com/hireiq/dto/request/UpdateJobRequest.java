package com.hireiq.dto.request;

import com.hireiq.enums.EmploymentType;
import com.hireiq.enums.JobStatus;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
public class UpdateJobRequest {
    @Size(max = 200) private String title;
    private String description;
    private String location;
    private EmploymentType employmentType;
    private String experienceRequired;
    @PositiveOrZero private BigDecimal salaryMin;
    @PositiveOrZero private BigDecimal salaryMax;
    private String currency;
    @Future private LocalDate applicationDeadline;
    @Positive private Integer openings;
    private JobStatus status;
    private List<String> requiredSkills;
}