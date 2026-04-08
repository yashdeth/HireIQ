package com.hireiq.dto.response;

import com.hireiq.enums.InterviewType;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class InterviewResponse {
    private Long id;
    private String interviewTitle;
    private InterviewType interviewType;
    private Integer totalScore;
    private String overallFeedback;
    private Integer durationInMinutes;
    private LocalDateTime generatedAt;
    private LocalDateTime completedAt;
    private List<InterviewQuestionResponse> questions;
}