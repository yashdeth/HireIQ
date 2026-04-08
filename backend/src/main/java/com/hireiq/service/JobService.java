package com.hireiq.service;

import com.hireiq.dto.request.CreateJobRequest;
import com.hireiq.dto.request.UpdateJobRequest;
import com.hireiq.dto.response.JobResponse;
import com.hireiq.enums.JobStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface JobService {
    JobResponse createJob(Long recruiterId, CreateJobRequest request);
    JobResponse updateJob(Long jobId, Long recruiterId, UpdateJobRequest request);
    void deleteJob(Long jobId, Long recruiterId);
    JobResponse getJobById(Long jobId);
    Page<JobResponse> getAllJobs(String keyword, String location, String employmentType, JobStatus status, Pageable pageable);
    Page<JobResponse> getJobsByRecruiter(Long recruiterId, Pageable pageable);
    JobResponse closeJob(Long jobId, Long recruiterId);
}