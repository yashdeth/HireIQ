package com.hireiq.dto.response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class RecruiterProfileResponse {
    private Long id;
    private Long userId;
    private String firstName;
    private String lastName;
    private String email;
    private String designation;
    private String bio;
    private CompanyResponse company;
}