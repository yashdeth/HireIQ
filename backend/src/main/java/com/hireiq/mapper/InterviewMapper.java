package com.hireiq.mapper;

import com.hireiq.dto.response.InterviewAnswerResponse;
import com.hireiq.dto.response.InterviewEvaluationResponse;
import com.hireiq.dto.response.InterviewQuestionResponse;
import com.hireiq.dto.response.InterviewResponse;
import com.hireiq.entity.Interview;
import com.hireiq.entity.InterviewAnswer;
import com.hireiq.entity.InterviewEvaluation;
import com.hireiq.entity.InterviewQuestion;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

@Mapper
public interface InterviewMapper {
    InterviewMapper INSTANCE = Mappers.getMapper(InterviewMapper.class);

    default InterviewResponse toResponse(Interview interview) {
        if (interview == null) return null;
        return InterviewResponse.builder()
                .id(interview.getId())
                .interviewTitle(interview.getInterviewTitle())
                .interviewType(interview.getInterviewType())
                .totalScore(interview.getTotalScore())
                .overallFeedback(interview.getOverallFeedback())
                .durationInMinutes(interview.getDurationInMinutes())
                .generatedAt(interview.getGeneratedAt())
                .completedAt(interview.getCompletedAt())
                .questions(interview.getQuestions() != null ?
                        interview.getQuestions().stream().map(this::toQuestionResponse).collect(java.util.stream.Collectors.toList()) : null)
                .build();
    }

    default InterviewQuestionResponse toQuestionResponse(InterviewQuestion question) {
        if (question == null) return null;
        return InterviewQuestionResponse.builder()
                .id(question.getId())
                .questionText(question.getQuestionText())
                .topic(question.getTopic())
                .difficulty(question.getDifficulty())
                .orderNumber(question.getOrderNumber())
                .answer(question.getAnswer() != null ? toAnswerResponse(question.getAnswer()) : null)
                .build();
    }

    default InterviewAnswerResponse toAnswerResponse(InterviewAnswer answer) {
        if (answer == null) return null;
        return InterviewAnswerResponse.builder()
                .id(answer.getId())
                .answerText(answer.getAnswerText())
                .submittedAt(answer.getSubmittedAt())
                .evaluation(answer.getEvaluation() != null ? toEvaluationResponse(answer.getEvaluation()) : null)
                .build();
    }

    default InterviewEvaluationResponse toEvaluationResponse(InterviewEvaluation eval) {
        if (eval == null) return null;
        return InterviewEvaluationResponse.builder()
                .correctnessScore(eval.getCorrectnessScore())
                .communicationScore(eval.getCommunicationScore())
                .technicalScore(eval.getTechnicalScore())
                .strengths(eval.getStrengths())
                .weaknesses(eval.getWeaknesses())
                .suggestion(eval.getSuggestion())
                .evaluatedAt(eval.getEvaluatedAt())
                .build();
    }
}