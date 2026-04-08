package com.hireiq.mapper;

import com.hireiq.dto.request.CreateJobRequest;
import com.hireiq.dto.request.UpdateJobRequest;
import com.hireiq.dto.response.CompanyResponse;
import com.hireiq.dto.response.JobResponse;
import com.hireiq.entity.Job;
import com.hireiq.entity.JobSkill;
import com.hireiq.entity.Company;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;
import java.util.stream.Collectors;

@Mapper
public interface JobMapper {
    JobMapper INSTANCE = Mappers.getMapper(JobMapper.class);

    default Job toEntity(CreateJobRequest request) {
        if (request == null) return null;
        Job job = new Job();
        job.setTitle(request.getTitle());
        job.setDescription(request.getDescription());
        job.setLocation(request.getLocation());
        job.setEmploymentType(request.getEmploymentType());
        job.setExperienceRequired(request.getExperienceRequired());
        job.setSalaryMin(request.getSalaryMin());
        job.setSalaryMax(request.getSalaryMax());
        job.setCurrency(request.getCurrency());
        job.setApplicationDeadline(request.getApplicationDeadline());
        job.setOpenings(request.getOpenings());
        // requiredSkills will be set separately
        return job;
    }

    default JobResponse toResponse(Job job, CompanyResponse company, boolean bookmarked, long applicationCount) {
        if (job == null) return null;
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
                .recruiterId(job.getRecruiter() != null ? job.getRecruiter().getId() : null)
                .recruiterName(job.getRecruiter() != null ? job.getRecruiter().getFirstName() + " " + job.getRecruiter().getLastName() : null)
                .company(company)
                .requiredSkills(job.getRequiredSkills() != null ?
                        job.getRequiredSkills().stream().map(JobSkill::getSkillName).collect(Collectors.toList()) : null)
                .createdAt(job.getCreatedAt())
                .updatedAt(job.getUpdatedAt())
                .bookmarked(bookmarked)
                .applicationCount(applicationCount)
                .build();
    }

    default void updateEntity(UpdateJobRequest request, Job job) {
        if (request == null || job == null) return;
        if (request.getTitle() != null) job.setTitle(request.getTitle());
        if (request.getDescription() != null) job.setDescription(request.getDescription());
        if (request.getLocation() != null) job.setLocation(request.getLocation());
        if (request.getEmploymentType() != null) job.setEmploymentType(request.getEmploymentType());
        if (request.getExperienceRequired() != null) job.setExperienceRequired(request.getExperienceRequired());
        if (request.getSalaryMin() != null) job.setSalaryMin(request.getSalaryMin());
        if (request.getSalaryMax() != null) job.setSalaryMax(request.getSalaryMax());
        if (request.getCurrency() != null) job.setCurrency(request.getCurrency());
        if (request.getApplicationDeadline() != null) job.setApplicationDeadline(request.getApplicationDeadline());
        if (request.getOpenings() != null) job.setOpenings(request.getOpenings());
        if (request.getStatus() != null) job.setStatus(request.getStatus());
    }
}