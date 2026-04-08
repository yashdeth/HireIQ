package com.hireiq.mapper;

import com.hireiq.dto.response.ResumeAnalysisResponse;
import com.hireiq.dto.response.ResumeResponse;
import com.hireiq.entity.Resume;
import com.hireiq.entity.ResumeAnalysis;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

@Mapper
public interface ResumeMapper {
    ResumeMapper INSTANCE = Mappers.getMapper(ResumeMapper.class);

    default ResumeResponse toResponse(Resume resume) {
        if (resume == null) return null;
        return ResumeResponse.builder()
                .id(resume.getId())
                .originalFileName(resume.getOriginalFileName())
                .storedFileName(resume.getStoredFileName())
                .fileSize(resume.getFileSize())
                .mimeType(resume.getMimeType())
                .active(resume.isActive())
                .uploadDate(resume.getUploadDate())
                .build();
    }

    default ResumeAnalysisResponse toAnalysisResponse(ResumeAnalysis analysis) {
        if (analysis == null) return null;
        return ResumeAnalysisResponse.builder()
                .atsScore(analysis.getAtsScore())
                .strengths(analysis.getStrengths())
                .weaknesses(analysis.getWeaknesses())
                .missingSkills(analysis.getMissingSkills())
                .improvementSuggestions(analysis.getImprovementSuggestions())
                .summary(analysis.getSummary())
                .analyzedAt(analysis.getAnalyzedAt())
                .build();
    }
}