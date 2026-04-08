package com.hireiq.service.impl;

import com.hireiq.enums.JobStatus;
import com.hireiq.enums.ApplicationStatus;
import com.hireiq.dto.request.RecruiterProfileRequest;
import com.hireiq.dto.response.CompanyResponse;
import com.hireiq.dto.response.DashboardStatsResponse;
import com.hireiq.dto.response.RecruiterProfileResponse;
import com.hireiq.entity.Company;
import com.hireiq.entity.RecruiterProfile;
import com.hireiq.entity.User;
import com.hireiq.enums.ApplicationStatus;
import com.hireiq.exception.ResourceNotFoundException;
import com.hireiq.mapper.CompanyMapper;
import com.hireiq.repository.*;
import com.hireiq.service.RecruiterService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class RecruiterServiceImpl implements RecruiterService {

    private final UserRepository userRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;
    private final CompanyRepository companyRepository;
    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;

    @Override
    public RecruiterProfileResponse getProfile(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        RecruiterProfile profile = recruiterProfileRepository.findByUser_Id(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found"));
        CompanyResponse companyResponse = null;
        if (profile.getCompany() != null) {
            companyResponse = CompanyMapper.INSTANCE.toResponse(profile.getCompany());
        }
        return RecruiterProfileResponse.builder()
                .id(profile.getId())
                .userId(userId)
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .designation(profile.getDesignation())
                .bio(profile.getBio())
                .company(companyResponse)
                .build();
    }

    @Override
    @Transactional
    public RecruiterProfileResponse updateProfile(Long userId, RecruiterProfileRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        RecruiterProfile profile = recruiterProfileRepository.findByUser_Id(userId)
                .orElse(RecruiterProfile.builder().user(user).build());
        profile.setDesignation(request.getDesignation());
        profile.setBio(request.getBio());
        if (request.getCompanyId() != null) {
            Company company = companyRepository.findById(request.getCompanyId())
                    .orElseThrow(() -> new ResourceNotFoundException("Company not found"));
            profile.setCompany(company);
        }
        recruiterProfileRepository.save(profile);
        return getProfile(userId);
    }

    @Override
    public DashboardStatsResponse getDashboardStats(Long recruiterId) {
        long totalJobs = jobRepository.countByRecruiter_Id(recruiterId);
        long openJobs = jobRepository.countByRecruiter_IdAndStatus(recruiterId, JobStatus.OPEN);
        long totalApplications = applicationRepository.countByJob_Recruiter_Id(recruiterId);
        long shortlisted = applicationRepository.countByJob_Recruiter_IdAndApplicationStatus(recruiterId, ApplicationStatus.SHORTLISTED);
        long rejected = applicationRepository.countByJob_Recruiter_IdAndApplicationStatus(recruiterId, ApplicationStatus.REJECTED);
        long selected = applicationRepository.countByJob_Recruiter_IdAndApplicationStatus(recruiterId, ApplicationStatus.SELECTED);

        Map<String, Long> statusCounts = new HashMap<>();
        for (ApplicationStatus status : ApplicationStatus.values()) {
            long count = applicationRepository.countByJob_Recruiter_IdAndApplicationStatus(recruiterId, status);
            statusCounts.put(status.name(), count);
        }

        return DashboardStatsResponse.builder()
                .totalJobs(totalJobs)
                .openJobs(openJobs)
                .totalApplications(totalApplications)
                .shortlisted(shortlisted)
                .rejected(rejected)
                .selected(selected)
                .applicationsByStatus(statusCounts)
                .build();
    }
}