package com.hireiq.dto.response;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Data
@Builder
public class ResumeAnalysisResponse {
    private Integer atsScore;
    private String strengths;
    private String weaknesses;
    private Map<String, Object> missingSkills;
    private String improvementSuggestions;
    private String summary;
    private LocalDateTime analyzedAt;
    private String jobMatchDetails;
    private List<String> extractedSkills;
}