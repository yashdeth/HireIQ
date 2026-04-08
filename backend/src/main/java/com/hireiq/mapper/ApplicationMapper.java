package com.hireiq.mapper;

import com.hireiq.dto.response.ApplicationResponse;
import com.hireiq.entity.Application;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

@Mapper
public interface ApplicationMapper {
    ApplicationMapper INSTANCE = Mappers.getMapper(ApplicationMapper.class);

    default ApplicationResponse toResponse(Application app) {
        if (app == null) return null;
        return ApplicationResponse.builder()
                .id(app.getId())
                .jobId(app.getJob() != null ? app.getJob().getId() : null)
                .jobTitle(app.getJob() != null ? app.getJob().getTitle() : null)
                .candidateId(app.getCandidate() != null ? app.getCandidate().getId() : null)
                .candidateName(app.getCandidate() != null ? app.getCandidate().getFirstName() + " " + app.getCandidate().getLastName() : null)
                .resumeId(app.getResume() != null ? app.getResume().getId() : null)
                .resumeFileName(app.getResume() != null ? app.getResume().getOriginalFileName() : null)
                .status(app.getApplicationStatus())
                .appliedAt(app.getAppliedAt())
                .updatedAt(app.getUpdatedAt())
                .build();
    }
}