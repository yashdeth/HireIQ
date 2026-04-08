package com.hireiq.service.impl;

import com.hireiq.enums.JobStatus;
import com.hireiq.enums.NotificationType;
import com.hireiq.constant.ErrorMessages;
import com.hireiq.dto.request.ApplicationRequest;
import com.hireiq.dto.request.ApplicationStatusUpdateRequest;
import com.hireiq.dto.response.ApplicationResponse;
import com.hireiq.entity.Application;
import com.hireiq.entity.Job;
import com.hireiq.entity.Resume;
import com.hireiq.entity.User;
import com.hireiq.enums.ApplicationStatus;
import com.hireiq.exception.BadRequestException;
import com.hireiq.exception.DuplicateResourceException;
import com.hireiq.exception.ResourceNotFoundException;
import com.hireiq.mapper.ApplicationMapper;
import com.hireiq.repository.ApplicationRepository;
import com.hireiq.repository.JobRepository;
import com.hireiq.repository.ResumeRepository;
import com.hireiq.repository.UserRepository;
import com.hireiq.service.ApplicationService;
import com.hireiq.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Set;

@Service
@RequiredArgsConstructor
@Slf4j
public class ApplicationServiceImpl implements ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final ResumeRepository resumeRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    private static final Set<ApplicationStatus> ALLOWED_STATUS_TRANSITIONS = Set.of(
            ApplicationStatus.APPLIED, ApplicationStatus.UNDER_REVIEW,
            ApplicationStatus.SHORTLISTED, ApplicationStatus.INTERVIEW_SCHEDULED,
            ApplicationStatus.SELECTED, ApplicationStatus.REJECTED
    );

    @Override
    @Transactional
    public ApplicationResponse apply(Long candidateId, ApplicationRequest request) {
        Job job = jobRepository.findById(request.getJobId())
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.JOB_NOT_FOUND));
        if (job.getStatus() != JobStatus.OPEN) {
            throw new BadRequestException("Job is not open for applications");
        }
        if (applicationRepository.existsByCandidate_IdAndJob_IdAndApplicationStatusNot(
                candidateId, request.getJobId(), ApplicationStatus.WITHDRAWN)) {
            throw new DuplicateResourceException(ErrorMessages.DUPLICATE_APPLICATION);
        }

        User candidate = userRepository.findById(candidateId)
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.USER_NOT_FOUND));

        Resume resume;
        if (request.getResumeId() != null) {
            resume = resumeRepository.findById(request.getResumeId())
                    .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.RESUME_NOT_FOUND));
            if (!resume.getCandidate().getId().equals(candidateId)) {
                throw new BadRequestException("Resume does not belong to candidate");
            }
        } else {
            resume = resumeRepository.findByCandidate_IdAndActiveTrue(candidateId)
                    .orElseThrow(() -> new BadRequestException("No active resume found. Please upload a resume first."));
        }

        Application application = Application.builder()
                .candidate(candidate)
                .job(job)
                .recruiter(job.getRecruiter())
                .resume(resume)
                .applicationStatus(ApplicationStatus.APPLIED)
                .appliedAt(LocalDateTime.now())
                .updatedAt(LocalDateTime.now())
                .build();
        application = applicationRepository.save(application);

        notificationService.createNotification(candidateId, "Application Submitted",
                "You have applied for '" + job.getTitle() + "'", NotificationType.APPLICATION_SUBMITTED);
        notificationService.createNotification(job.getRecruiter().getId(), "New Application",
                "A new application has been submitted for '" + job.getTitle() + "' by " + candidate.getFirstName(),
                NotificationType.APPLICATION_SUBMITTED);

        log.info("Application submitted by candidate {} for job {}", candidateId, job.getId());
        return ApplicationMapper.INSTANCE.toResponse(application);
    }

    @Override
    @Transactional
    public ApplicationResponse updateStatus(Long applicationId, Long recruiterId, ApplicationStatusUpdateRequest request) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.APPLICATION_NOT_FOUND));
        if (!application.getJob().getRecruiter().getId().equals(recruiterId)) {
            throw new BadRequestException(ErrorMessages.UNAUTHORIZED);
        }
        ApplicationStatus newStatus = request.getStatus();
        ApplicationStatus currentStatus = application.getApplicationStatus();
        if (currentStatus == ApplicationStatus.WITHDRAWN || currentStatus == ApplicationStatus.REJECTED ||
                currentStatus == ApplicationStatus.SELECTED) {
            throw new BadRequestException(ErrorMessages.INVALID_STATUS_TRANSITION);
        }
        if (!ALLOWED_STATUS_TRANSITIONS.contains(newStatus)) {
            throw new BadRequestException("Invalid status");
        }
        // Allow only forward transitions (simplified)
        if (newStatus.ordinal() < currentStatus.ordinal()) {
            throw new BadRequestException("Cannot move backwards in status");
        }
        application.setApplicationStatus(newStatus);
        application.setUpdatedAt(LocalDateTime.now());
        application = applicationRepository.save(application);

        // Notify candidate
        notificationService.createNotification(application.getCandidate().getId(), "Application Status Update",
                "Your application for '" + application.getJob().getTitle() + "' is now " + newStatus.name(),
                NotificationType.APPLICATION_SHORTLISTED); // generic
        if (newStatus == ApplicationStatus.SHORTLISTED) {
            // Send shortlisted email via email service? Already handled in notification.
        }
        log.info("Application {} status updated to {} by recruiter {}", applicationId, newStatus, recruiterId);
        return ApplicationMapper.INSTANCE.toResponse(application);
    }

    @Override
    @Transactional
    public void withdrawApplication(Long applicationId, Long candidateId) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.APPLICATION_NOT_FOUND));
        if (!application.getCandidate().getId().equals(candidateId)) {
            throw new BadRequestException(ErrorMessages.UNAUTHORIZED);
        }
        if (application.getApplicationStatus() == ApplicationStatus.SELECTED ||
                application.getApplicationStatus() == ApplicationStatus.REJECTED) {
            throw new BadRequestException("Cannot withdraw application at this stage");
        }
        application.setApplicationStatus(ApplicationStatus.WITHDRAWN);
        application.setUpdatedAt(LocalDateTime.now());
        applicationRepository.save(application);
        log.info("Application {} withdrawn by candidate {}", applicationId, candidateId);
    }

    @Override
    public Page<ApplicationResponse> getApplicationsByCandidate(Long candidateId, Pageable pageable) {
        return applicationRepository.findByCandidate_Id(candidateId, pageable)
                .map(ApplicationMapper.INSTANCE::toResponse);
    }

    @Override
    public Page<ApplicationResponse> getApplicationsByJob(Long jobId, Pageable pageable) {
        return applicationRepository.findByJob_Id(jobId, pageable)
                .map(ApplicationMapper.INSTANCE::toResponse);
    }

    @Override
    public Page<ApplicationResponse> getApplicationsByRecruiter(Long recruiterId, Pageable pageable) {
        return applicationRepository.findByJob_Recruiter_Id(recruiterId, pageable)
                .map(ApplicationMapper.INSTANCE::toResponse);
    }

    @Override
    public ApplicationResponse getApplicationById(Long applicationId) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.APPLICATION_NOT_FOUND));
        return ApplicationMapper.INSTANCE.toResponse(application);
    }
}