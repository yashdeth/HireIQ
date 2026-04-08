package com.hireiq.dto.request;

import lombok.Data;

@Data
public class CompanyRequest {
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