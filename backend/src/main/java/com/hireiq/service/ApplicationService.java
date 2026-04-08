package com.hireiq.service;

import com.hireiq.dto.request.ApplicationRequest;
import com.hireiq.dto.request.ApplicationStatusUpdateRequest;
import com.hireiq.dto.response.ApplicationResponse;
import com.hireiq.enums.ApplicationStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ApplicationService {
    ApplicationResponse apply(Long candidateId, ApplicationRequest request);
    ApplicationResponse updateStatus(Long applicationId, Long recruiterId, ApplicationStatusUpdateRequest request);
    void withdrawApplication(Long applicationId, Long candidateId);
    Page<ApplicationResponse> getApplicationsByCandidate(Long candidateId, Pageable pageable);
    Page<ApplicationResponse> getApplicationsByJob(Long jobId, Pageable pageable);
    Page<ApplicationResponse> getApplicationsByRecruiter(Long recruiterId, Pageable pageable);
    ApplicationResponse getApplicationById(Long applicationId);
}