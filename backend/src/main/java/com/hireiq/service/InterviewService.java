package com.hireiq.service;

import com.hireiq.dto.request.GenerateInterviewRequest;
import com.hireiq.dto.request.SubmitAnswerRequest;
import com.hireiq.dto.response.InterviewResponse;

public interface InterviewService {
    InterviewResponse generateInterview(Long candidateId, GenerateInterviewRequest request);
    InterviewResponse getInterview(Long interviewId);
    InterviewResponse submitAnswer(Long candidateId, SubmitAnswerRequest request);
    InterviewResponse completeInterview(Long interviewId, Long candidateId);
}