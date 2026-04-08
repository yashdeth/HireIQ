package com.hireiq.dto.response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CompanyResponse {
    private Long id;
    private String companyName;
    private String website;
    private String email;
    private String phone;
    private String logoUrl;
    private String description;
    private String headquarters;
    private String industry;
    private Integer employeeCount;
}