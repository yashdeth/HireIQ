package com.hireiq.dto.request;

import com.hireiq.enums.InterviewDifficulty;
import lombok.Data;

@Data
public class GenerateInterviewRequest {
    private Long jobId;
    private Long resumeId;
    private InterviewDifficulty difficulty = InterviewDifficulty.MEDIUM;
    private Integer questionCount = 5;
}