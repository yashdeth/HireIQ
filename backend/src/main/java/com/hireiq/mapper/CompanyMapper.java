package com.hireiq.mapper;

import com.hireiq.dto.request.CompanyRequest;
import com.hireiq.dto.response.CompanyResponse;
import com.hireiq.entity.Company;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

@Mapper
public interface CompanyMapper {
    CompanyMapper INSTANCE = Mappers.getMapper(CompanyMapper.class);

    default Company toEntity(CompanyRequest request) {
        if (request == null) return null;
        Company company = new Company();
        company.setCompanyName(request.getCompanyName());
        company.setWebsite(request.getWebsite());
        company.setEmail(request.getEmail());
        company.setPhone(request.getPhone());
        company.setLogoUrl(request.getLogoUrl());
        company.setDescription(request.getDescription());
        company.setHeadquarters(request.getHeadquarters());
        company.setIndustry(request.getIndustry());
        company.setEmployeeCount(request.getEmployeeCount());
        return company;
    }

    default CompanyResponse toResponse(Company company) {
        if (company == null) return null;
        return CompanyResponse.builder()
                .id(company.getId())
                .companyName(company.getCompanyName())
                .website(company.getWebsite())
                .email(company.getEmail())
                .phone(company.getPhone())
                .logoUrl(company.getLogoUrl())
                .description(company.getDescription())
                .headquarters(company.getHeadquarters())
                .industry(company.getIndustry())
                .employeeCount(company.getEmployeeCount())
                .build();
    }

    default void updateEntity(CompanyRequest request, Company company) {
        if (request == null || company == null) return;
        if (request.getCompanyName() != null) company.setCompanyName(request.getCompanyName());
        if (request.getWebsite() != null) company.setWebsite(request.getWebsite());
        if (request.getEmail() != null) company.setEmail(request.getEmail());
        if (request.getPhone() != null) company.setPhone(request.getPhone());
        if (request.getLogoUrl() != null) company.setLogoUrl(request.getLogoUrl());
        if (request.getDescription() != null) company.setDescription(request.getDescription());
        if (request.getHeadquarters() != null) company.setHeadquarters(request.getHeadquarters());
        if (request.getIndustry() != null) company.setIndustry(request.getIndustry());
        if (request.getEmployeeCount() != null) company.setEmployeeCount(request.getEmployeeCount());
    }
}