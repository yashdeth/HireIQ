package com.hireiq.service.impl;

import com.hireiq.enums.NotificationType;
import com.hireiq.constant.ErrorMessages;
import com.hireiq.dto.request.GenerateInterviewRequest;
import com.hireiq.dto.request.SubmitAnswerRequest;
import com.hireiq.dto.response.InterviewResponse;
import com.hireiq.entity.*;
import com.hireiq.enums.InterviewDifficulty;
import com.hireiq.enums.InterviewType;
import com.hireiq.exception.BadRequestException;
import com.hireiq.exception.ResourceNotFoundException;
import com.hireiq.mapper.InterviewMapper;
import com.hireiq.repository.*;
import com.hireiq.service.AIService;
import com.hireiq.service.InterviewService;
import com.hireiq.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class InterviewServiceImpl implements InterviewService {

    private final InterviewRepository interviewRepository;
    private final InterviewQuestionRepository questionRepository;
    private final InterviewAnswerRepository answerRepository;
    private final InterviewEvaluationRepository evaluationRepository;
    private final ResumeRepository resumeRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final ApplicationRepository applicationRepository;
    private final AIService aiService;
    private final NotificationService notificationService;

    @Override
    @Transactional
    public InterviewResponse generateInterview(Long candidateId, GenerateInterviewRequest request) {
        User candidate = userRepository.findById(candidateId)
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.USER_NOT_FOUND));

        Resume resume;
        if (request.getResumeId() != null) {
            resume = resumeRepository.findById(request.getResumeId())
                    .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.RESUME_NOT_FOUND));
        } else {
            resume = resumeRepository.findByCandidate_IdAndActiveTrue(candidateId)
                    .orElseThrow(() -> new BadRequestException("No active resume found"));
        }

        String jobDescription = null;
        if (request.getJobId() != null) {
            Job job = jobRepository.findById(request.getJobId())
                    .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.JOB_NOT_FOUND));
            jobDescription = job.getDescription();
        }

        Interview interview = Interview.builder()
                .candidate(candidate)
                .interviewTitle("Mock Interview - " + LocalDateTime.now())
                .generatedAt(LocalDateTime.now())
                .interviewType(InterviewType.GENERAL)
                .durationInMinutes(30)
                .build();
        if (request.getJobId() != null) {
            interview.setInterviewType(InterviewType.JOB_SPECIFIC);
        }
        interview = interviewRepository.save(interview);

        // Generate questions via AI
        List<String> questionTexts = aiService.generateInterviewQuestions(resume.getExtractedText(), jobDescription,
                request.getDifficulty(), request.getQuestionCount());

        List<InterviewQuestion> questions = new ArrayList<>();
        int order = 1;
        for (String qText : questionTexts) {
            InterviewQuestion question = InterviewQuestion.builder()
                    .interview(interview)
                    .questionText(qText)
                    .topic("General")
                    .difficulty(request.getDifficulty())
                    .orderNumber(order++)
                    .build();
            questions.add(questionRepository.save(question));
        }
        interview.setQuestions(questions);
        interviewRepository.save(interview);

        notificationService.createNotification(candidateId, "Interview Generated",
                "Your mock interview has been generated with " + questions.size() + " questions.",
                NotificationType.INTERVIEW_GENERATED);

        log.info("Interview generated for candidate {} with {} questions", candidateId, questions.size());
        return InterviewMapper.INSTANCE.toResponse(interview);
    }

    @Override
    public InterviewResponse getInterview(Long interviewId) {
        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.INTERVIEW_NOT_FOUND));
        return InterviewMapper.INSTANCE.toResponse(interview);
    }

    @Override
    @Transactional
    public InterviewResponse submitAnswer(Long candidateId, SubmitAnswerRequest request) {
        InterviewQuestion question = questionRepository.findById(request.getQuestionId())
                .orElseThrow(() -> new ResourceNotFoundException("Question not found"));
        if (!question.getInterview().getCandidate().getId().equals(candidateId)) {
            throw new BadRequestException(ErrorMessages.UNAUTHORIZED);
        }
        if (question.getAnswer() != null) {
            throw new BadRequestException("Answer already submitted for this question");
        }

        InterviewAnswer answer = InterviewAnswer.builder()
                .question(question)
                .answerText(request.getAnswerText())
                .submittedAt(LocalDateTime.now())
                .build();
        answer = answerRepository.save(answer);

        // Evaluate answer via AI
        InterviewEvaluation evaluation = aiService.evaluateAnswer(question.getQuestionText(), request.getAnswerText());
        evaluation.setAnswer(answer);
        evaluation.setEvaluatedAt(LocalDateTime.now());
        evaluation = evaluationRepository.save(evaluation);

        answer.setEvaluation(evaluation);
        answerRepository.save(answer);

        // Check if all questions answered
        Interview interview = question.getInterview();
        long answeredCount = interview.getQuestions().stream()
                .filter(q -> q.getAnswer() != null).count();
        if (answeredCount == interview.getQuestions().size()) {
            // Complete interview automatically
            completeInterview(interview.getId(), candidateId);
        }

        return InterviewMapper.INSTANCE.toResponse(interview);
    }

    @Override
    @Transactional
    public InterviewResponse completeInterview(Long interviewId, Long candidateId) {
        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.INTERVIEW_NOT_FOUND));
        if (!interview.getCandidate().getId().equals(candidateId)) {
            throw new BadRequestException(ErrorMessages.UNAUTHORIZED);
        }
        interview.setCompletedAt(LocalDateTime.now());
        // Calculate total score from evaluations
        int totalScore = 0;
        int count = 0;
        for (InterviewQuestion q : interview.getQuestions()) {
            if (q.getAnswer() != null && q.getAnswer().getEvaluation() != null) {
                totalScore += q.getAnswer().getEvaluation().getCorrectnessScore();
                count++;
            }
        }
        if (count > 0) {
            interview.setTotalScore(totalScore / count);
        }
        // Generate overall feedback via AI (simplified)
        interview.setOverallFeedback("Interview completed. Review individual answers for detailed feedback.");
        interview = interviewRepository.save(interview);

        notificationService.createNotification(candidateId, "Interview Completed",
                "Your interview has been completed. Score: " + interview.getTotalScore() + "%",
                NotificationType.INTERVIEW_COMPLETED);

        return InterviewMapper.INSTANCE.toResponse(interview);
    }
}