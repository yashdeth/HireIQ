package com.hireiq.dto.request;

import lombok.Data;

@Data
public class RecruiterProfileRequest {
    private String designation;
    private String bio;
    private Long companyId;
}