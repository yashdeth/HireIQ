package com.hireiq.dto.response;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class InterviewEvaluationResponse {
    private Integer correctnessScore;
    private Integer communicationScore;
    private Integer technicalScore;
    private String strengths;
    private String weaknesses;
    private String suggestion;
    private LocalDateTime evaluatedAt;
}