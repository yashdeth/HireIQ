package com.hireiq.dto.response;

import com.hireiq.enums.InterviewDifficulty;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class InterviewQuestionResponse {
    private Long id;
    private String questionText;
    private String topic;
    private InterviewDifficulty difficulty;
    private Integer orderNumber;
    private InterviewAnswerResponse answer;
}