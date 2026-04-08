package com.hireiq.controller;

import com.hireiq.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import com.hireiq.dto.response.ApplicationResponse;
import com.hireiq.dto.response.InterviewResponse;
import com.hireiq.dto.request.*;
import com.hireiq.dto.response.ApiResponse;
import com.hireiq.dto.response.CandidateProfileResponse;
import com.hireiq.dto.response.ResumeAnalysisResponse;
import com.hireiq.dto.response.ResumeResponse;
import com.hireiq.service.ResumeService;
import com.hireiq.service.ApplicationService;
import com.hireiq.service.InterviewService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/v1/candidate")
@RequiredArgsConstructor
@PreAuthorize("hasRole('CANDIDATE')")
@Tag(name = "Candidate", description = "Candidate operations")
public class CandidateController {

    private final ResumeService resumeService;
    private final ApplicationService applicationService;
    private final InterviewService interviewService;

    @GetMapping("/profile")
    @Operation(summary = "Get candidate profile")
    public ResponseEntity<ApiResponse<CandidateProfileResponse>> getProfile(Authentication auth) {
        Long userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success("Profile fetched", resumeService.getCandidateProfile(userId)));
    }

    @PutMapping("/profile")
    @Operation(summary = "Update candidate profile")
    public ResponseEntity<ApiResponse<CandidateProfileResponse>> updateProfile(@Valid @RequestBody CandidateProfileRequest request, Authentication auth) {
        Long userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success("Profile updated", resumeService.updateCandidateProfile(userId, request)));
    }

    @PostMapping(value = "/resume", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Upload resume")
    public ResponseEntity<ApiResponse<ResumeResponse>> uploadResume(@RequestParam("file") MultipartFile file, Authentication auth) throws IOException {
        Long userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success("Resume uploaded", resumeService.uploadResume(userId, file)));
    }

    @GetMapping("/resume")
    @Operation(summary = "Get active resume")
    public ResponseEntity<ApiResponse<ResumeResponse>> getActiveResume(Authentication auth) {
        Long userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success("Active resume", resumeService.getActiveResume(userId)));
    }

    @GetMapping("/resume/history")
    @Operation(summary = "Get resume history")
    public ResponseEntity<ApiResponse<List<ResumeResponse>>> getResumeHistory(Authentication auth) {
        Long userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success("Resume history", resumeService.getResumeHistory(userId)));
    }

    @DeleteMapping("/resume/{id}")
    @Operation(summary = "Delete resume")
    public ResponseEntity<ApiResponse<Void>> deleteResume(@PathVariable Long id, Authentication auth) {
        Long userId = getUserId(auth);
        resumeService.deleteResume(id, userId);
        return ResponseEntity.ok(ApiResponse.success("Resume deleted", null));
    }

    @PostMapping("/resume/analyze")
    @Operation(summary = "Analyze resume")
    public ResponseEntity<ApiResponse<ResumeAnalysisResponse>> analyzeResume(@RequestParam(required = false) Long jobId, Authentication auth) {
        Long userId = getUserId(auth);
        ResumeResponse active = resumeService.getActiveResume(userId);
        return ResponseEntity.ok(ApiResponse.success("Resume analyzed", resumeService.analyzeResume(active.getId(), jobId)));
    }

    @GetMapping("/resume/analysis")
    @Operation(summary = "Get resume analysis")
    public ResponseEntity<ApiResponse<ResumeAnalysisResponse>> getResumeAnalysis(@RequestParam Long resumeId) {
        return ResponseEntity.ok(ApiResponse.success("Analysis fetched", resumeService.getResumeAnalysis(resumeId)));
    }

    @PostMapping("/applications")
    @Operation(summary = "Apply for a job")
    public ResponseEntity<ApiResponse<ApplicationResponse>> apply(@Valid @RequestBody ApplicationRequest request, Authentication auth) {
        Long userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success("Application submitted", applicationService.apply(userId, request)));
    }

    @PutMapping("/applications/{id}/withdraw")
    @Operation(summary = "Withdraw application")
    public ResponseEntity<ApiResponse<Void>> withdraw(@PathVariable Long id, Authentication auth) {
        Long userId = getUserId(auth);
        applicationService.withdrawApplication(id, userId);
        return ResponseEntity.ok(ApiResponse.success("Application withdrawn", null));
    }

    @GetMapping("/applications")
    @Operation(summary = "Get my applications")
    public ResponseEntity<ApiResponse<Page<ApplicationResponse>>> getApplications(Authentication auth,
                                                                                  @RequestParam(defaultValue = "0") int page,
                                                                                  @RequestParam(defaultValue = "10") int size) {
        Long userId = getUserId(auth);
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(ApiResponse.success("Applications", applicationService.getApplicationsByCandidate(userId, pageable)));
    }

    @PostMapping("/interviews/generate")
    @Operation(summary = "Generate mock interview")
    public ResponseEntity<ApiResponse<InterviewResponse>> generateInterview(@Valid @RequestBody GenerateInterviewRequest request, Authentication auth) {
        Long userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success("Interview generated", interviewService.generateInterview(userId, request)));
    }

    @PostMapping("/interviews/answer")
    @Operation(summary = "Submit answer for interview question")
    public ResponseEntity<ApiResponse<InterviewResponse>> submitAnswer(@Valid @RequestBody SubmitAnswerRequest request, Authentication auth) {
        Long userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success("Answer submitted", interviewService.submitAnswer(userId, request)));
    }

    @GetMapping("/interviews/{id}")
    @Operation(summary = "Get interview details")
    public ResponseEntity<ApiResponse<InterviewResponse>> getInterview(@PathVariable Long id, Authentication auth) {
        return ResponseEntity.ok(ApiResponse.success("Interview fetched", interviewService.getInterview(id)));
    }

    @PostMapping("/interviews/{id}/complete")
    @Operation(summary = "Complete interview")
    public ResponseEntity<ApiResponse<InterviewResponse>> completeInterview(@PathVariable Long id, Authentication auth) {
        Long userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success("Interview completed", interviewService.completeInterview(id, userId)));
    }

    private Long getUserId(Authentication auth) {
        User user = (User) auth.getPrincipal();
        return user.getId();
    }
}