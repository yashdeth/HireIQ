package com.hireiq.dto.response;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class InterviewAnswerResponse {
    private Long id;
    private String answerText;
    private LocalDateTime submittedAt;
    private InterviewEvaluationResponse evaluation;
}