package com.hireiq.dto.request;

import com.hireiq.enums.EmploymentType;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
public class CreateJobRequest {
    @NotBlank @Size(max = 200) private String title;
    @NotBlank private String description;
    private String location;
    @NotNull private EmploymentType employmentType;
    private String experienceRequired;
    @PositiveOrZero private BigDecimal salaryMin;
    @PositiveOrZero private BigDecimal salaryMax;
    private String currency;
    @Future private LocalDate applicationDeadline;
    @Positive private Integer openings = 1;
    private List<String> requiredSkills;
    private Long companyId;
}

