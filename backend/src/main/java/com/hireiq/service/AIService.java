package com.hireiq.service;

import com.hireiq.entity.Resume;
import com.hireiq.entity.ResumeAnalysis;
import com.hireiq.entity.InterviewEvaluation;
import com.hireiq.enums.InterviewDifficulty;

import java.util.List;

public interface AIService {
    ResumeAnalysis analyzeResume(Resume resume, String jobDescription);
    List<String> extractSkills(String resumeText);
    List<String> generateInterviewQuestions(String resumeText, String jobDescription, InterviewDifficulty difficulty, int count);
    InterviewEvaluation evaluateAnswer(String question, String answer);
}