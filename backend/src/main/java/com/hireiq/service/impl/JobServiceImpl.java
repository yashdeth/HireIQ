package com.hireiq.service.impl;

import com.hireiq.constant.ErrorMessages;
import com.hireiq.dto.request.CreateJobRequest;
import com.hireiq.dto.request.UpdateJobRequest;
import com.hireiq.dto.response.CompanyResponse;
import com.hireiq.dto.response.JobResponse;
import com.hireiq.entity.Company;
import com.hireiq.entity.Job;
import com.hireiq.entity.JobSkill;
import com.hireiq.entity.User;
import com.hireiq.enums.JobStatus;
import com.hireiq.exception.BadRequestException;
import com.hireiq.exception.ResourceNotFoundException;
import com.hireiq.mapper.CompanyMapper;
import com.hireiq.mapper.JobMapper;
import com.hireiq.repository.CompanyRepository;
import com.hireiq.repository.JobRepository;
import com.hireiq.repository.JobSkillRepository;
import com.hireiq.repository.UserRepository;
import com.hireiq.service.JobService;
import com.hireiq.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class JobServiceImpl implements JobService {

    private final JobRepository jobRepository;
    private final JobSkillRepository jobSkillRepository;
    private final UserRepository userRepository;
    private final CompanyRepository companyRepository;
    private final NotificationService notificationService;

    @Override
    @Transactional
    public JobResponse createJob(Long recruiterId, CreateJobRequest request) {
        User recruiter = userRepository.findById(recruiterId)
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.USER_NOT_FOUND));

        Job job = JobMapper.INSTANCE.toEntity(request);
        job.setRecruiter(recruiter);
        if (request.getCompanyId() != null) {
            Company company = companyRepository.findById(request.getCompanyId())
                    .orElseThrow(() -> new ResourceNotFoundException("Company not found"));
            job.setCompany(company);
        }
        job.setStatus(JobStatus.OPEN);
        job = jobRepository.save(job);

        // Save skills
        if (request.getRequiredSkills() != null) {
            for (String skillName : request.getRequiredSkills()) {
                JobSkill skill = JobSkill.builder()
                        .job(job)
                        .skillName(skillName)
                        .build();
                jobSkillRepository.save(skill);
            }
        }
        log.info("Job created: {} by recruiter {}", job.getTitle(), recruiterId);
        return getJobResponse(job, false);
    }

    @Override
    @Transactional
    public JobResponse updateJob(Long jobId, Long recruiterId, UpdateJobRequest request) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.JOB_NOT_FOUND));
        if (!job.getRecruiter().getId().equals(recruiterId)) {
            throw new BadRequestException(ErrorMessages.UNAUTHORIZED);
        }
        JobMapper.INSTANCE.updateEntity(request, job);
        // Update skills
        if (request.getRequiredSkills() != null) {
            jobSkillRepository.deleteAll(job.getRequiredSkills());
            job.getRequiredSkills().clear();
            for (String skillName : request.getRequiredSkills()) {
                JobSkill skill = JobSkill.builder()
                        .job(job)
                        .skillName(skillName)
                        .build();
                jobSkillRepository.save(skill);
                job.getRequiredSkills().add(skill);
            }
        }
        job = jobRepository.save(job);
        log.info("Job updated: {}", jobId);
        return getJobResponse(job, false);
    }

    @Override
    @Transactional
    public void deleteJob(Long jobId, Long recruiterId) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.JOB_NOT_FOUND));
        if (!job.getRecruiter().getId().equals(recruiterId)) {
            throw new BadRequestException(ErrorMessages.UNAUTHORIZED);
        }
        jobRepository.delete(job);
        log.info("Job deleted: {}", jobId);
    }

    @Override
    public JobResponse getJobById(Long jobId) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.JOB_NOT_FOUND));
        return getJobResponse(job, false);
    }

    @Override
    public Page<JobResponse> getAllJobs(String keyword, String location, String employmentType, JobStatus status, Pageable pageable) {
        // Convert employmentType string to enum if provided
        String empType = null;
        if (employmentType != null && !employmentType.isEmpty()) {
            empType = employmentType;
        }
        Page<Job> page = jobRepository.searchJobs(keyword, location, empType, status, pageable);
        return page.map(job -> getJobResponse(job, false));
    }

    @Override
    public Page<JobResponse> getJobsByRecruiter(Long recruiterId, Pageable pageable) {
        return jobRepository.findByRecruiter_Id(recruiterId, pageable)
                .map(job -> getJobResponse(job, false));
    }

    @Override
    @Transactional
    public JobResponse closeJob(Long jobId, Long recruiterId) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.JOB_NOT_FOUND));
        if (!job.getRecruiter().getId().equals(recruiterId)) {
            throw new BadRequestException(ErrorMessages.UNAUTHORIZED);
        }
        job.setStatus(JobStatus.CLOSED);
        job = jobRepository.save(job);
        return getJobResponse(job, false);
    }

    private JobResponse getJobResponse(Job job, boolean bookmarked) {
        CompanyResponse companyResponse = null;
        if (job.getCompany() != null) {
            companyResponse = CompanyMapper.INSTANCE.toResponse(job.getCompany());
        }
        long applicationCount = job.getApplications() != null ? job.getApplications().size() : 0;
        return JobResponse.builder()
                .id(job.getId())
                .title(job.getTitle())
                .description(job.getDescription())
                .location(job.getLocation())
                .employmentType(job.getEmploymentType())
                .experienceRequired(job.getExperienceRequired())
                .salaryMin(job.getSalaryMin())
                .salaryMax(job.getSalaryMax())
                .currency(job.getCurrency())
                .applicationDeadline(job.getApplicationDeadline())
                .status(job.getStatus())
                .openings(job.getOpenings())
                .recruiterId(job.getRecruiter().getId())
                .recruiterName(job.getRecruiter().getFirstName() + " " + job.getRecruiter().getLastName())
                .company(companyResponse)
                .requiredSkills(job.getRequiredSkills().stream().map(JobSkill::getSkillName).collect(Collectors.toList()))
                .createdAt(job.getCreatedAt())
                .updatedAt(job.getUpdatedAt())
                .bookmarked(bookmarked)
                .applicationCount(applicationCount)
                .build();
    }
}