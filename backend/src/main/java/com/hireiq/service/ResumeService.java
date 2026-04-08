package com.hireiq.service;

import com.hireiq.dto.request.CandidateProfileRequest;
import com.hireiq.dto.response.CandidateProfileResponse;
import com.hireiq.dto.response.ResumeAnalysisResponse;
import com.hireiq.dto.response.ResumeResponse;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

public interface ResumeService {
    CandidateProfileResponse getCandidateProfile(Long userId);
    CandidateProfileResponse updateCandidateProfile(Long userId, CandidateProfileRequest request);
    ResumeResponse uploadResume(Long userId, MultipartFile file) throws IOException;
    List<ResumeResponse> getResumeHistory(Long userId);
    ResumeResponse getActiveResume(Long userId);
    ResumeResponse getResumeById(Long resumeId);
    void deleteResume(Long resumeId, Long userId);
    ResumeAnalysisResponse analyzeResume(Long resumeId, Long jobId);
    ResumeAnalysisResponse getResumeAnalysis(Long resumeId);
}