package com.hireiq.controller;

import com.hireiq.entity.User;
import com.hireiq.dto.request.*;
import com.hireiq.dto.response.*;
import com.hireiq.service.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/v1/recruiter")
@RequiredArgsConstructor
@PreAuthorize("hasRole('RECRUITER')")
@Tag(name = "Recruiter", description = "Recruiter operations")
public class RecruiterController {

    private final RecruiterService recruiterService;
    private final JobService jobService;
    private final ApplicationService applicationService;
    private final ResumeService resumeService;
    private final InterviewService interviewService;

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<RecruiterProfileResponse>> getProfile(Authentication auth) {
        Long userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success("Profile fetched", recruiterService.getProfile(userId)));
    }

    @PutMapping("/profile")
    public ResponseEntity<ApiResponse<RecruiterProfileResponse>> updateProfile(@Valid @RequestBody RecruiterProfileRequest request, Authentication auth) {
        Long userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success("Profile updated", recruiterService.updateProfile(userId, request)));
    }

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<DashboardStatsResponse>> getDashboard(Authentication auth) {
        Long userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success("Dashboard stats", recruiterService.getDashboardStats(userId)));
    }

    @PostMapping("/jobs")
    public ResponseEntity<ApiResponse<JobResponse>> createJob(@Valid @RequestBody CreateJobRequest request, Authentication auth) {
        Long userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success("Job created", jobService.createJob(userId, request)));
    }

    @PutMapping("/jobs/{id}")
    public ResponseEntity<ApiResponse<JobResponse>> updateJob(@PathVariable Long id, @Valid @RequestBody UpdateJobRequest request, Authentication auth) {
        Long userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success("Job updated", jobService.updateJob(id, userId, request)));
    }

    @DeleteMapping("/jobs/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteJob(@PathVariable Long id, Authentication auth) {
        Long userId = getUserId(auth);
        jobService.deleteJob(id, userId);
        return ResponseEntity.ok(ApiResponse.success("Job deleted", null));
    }

    @PutMapping("/jobs/{id}/close")
    public ResponseEntity<ApiResponse<JobResponse>> closeJob(@PathVariable Long id, Authentication auth) {
        Long userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success("Job closed", jobService.closeJob(id, userId)));
    }

    @GetMapping("/jobs")
    public ResponseEntity<ApiResponse<Page<JobResponse>>> getMyJobs(Authentication auth,
                                                                    @RequestParam(defaultValue = "0") int page,
                                                                    @RequestParam(defaultValue = "10") int size) {
        Long userId = getUserId(auth);
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(ApiResponse.success("Jobs fetched", jobService.getJobsByRecruiter(userId, pageable)));
    }

    @GetMapping("/applications")
    public ResponseEntity<ApiResponse<Page<ApplicationResponse>>> getApplications(Authentication auth,
                                                                                 @RequestParam(defaultValue = "0") int page,
                                                                                 @RequestParam(defaultValue = "10") int size) {
        Long userId = getUserId(auth);
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(ApiResponse.success("Applications fetched", applicationService.getApplicationsByRecruiter(userId, pageable)));
    }

    @PutMapping("/applications/{id}/status")
    public ResponseEntity<ApiResponse<ApplicationResponse>> updateApplicationStatus(@PathVariable Long id,
                                                                                    @Valid @RequestBody ApplicationStatusUpdateRequest request,
                                                                                    Authentication auth) {
        Long userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success("Status updated", applicationService.updateStatus(id, userId, request)));
    }

    @GetMapping("/resume/{id}")
    public ResponseEntity<ApiResponse<ResumeResponse>> getResume(@PathVariable Long id) {
        // Recruiter can view any resume? Should validate they have access via application.
        return ResponseEntity.ok(ApiResponse.success("Resume fetched", resumeService.getResumeById(id)));
    }

    @GetMapping("/resume/{id}/analysis")
    public ResponseEntity<ApiResponse<ResumeAnalysisResponse>> getResumeAnalysis(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Analysis fetched", resumeService.getResumeAnalysis(id)));
    }

    @GetMapping("/interviews/{id}")
    public ResponseEntity<ApiResponse<InterviewResponse>> getInterview(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Interview fetched", interviewService.getInterview(id)));
    }

    private Long getUserId(Authentication auth) {
        User user = (User) auth.getPrincipal();
        return user.getId();
    }
}