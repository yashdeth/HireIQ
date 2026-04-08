package com.hireiq.service.impl;

import com.hireiq.enums.NotificationType;
import com.hireiq.constant.AppConstants;
import com.hireiq.constant.ErrorMessages;
import com.hireiq.dto.request.CandidateProfileRequest;
import com.hireiq.dto.response.CandidateProfileResponse;
import com.hireiq.dto.response.ResumeAnalysisResponse;
import com.hireiq.dto.response.ResumeResponse;
import com.hireiq.entity.*;
import com.hireiq.exception.BadRequestException;
import com.hireiq.exception.FileStorageException;
import com.hireiq.exception.ResourceNotFoundException;
import com.hireiq.mapper.ResumeMapper;
import com.hireiq.repository.*;
import com.hireiq.service.AIService;
import com.hireiq.service.NotificationService;
import com.hireiq.service.ResumeService;
import com.hireiq.util.PDFParser;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class ResumeServiceImpl implements ResumeService {

    private final UserRepository userRepository;
    private final CandidateProfileRepository candidateProfileRepository;
    private final ResumeRepository resumeRepository;
    private final ResumeAnalysisRepository resumeAnalysisRepository;
    private final ResumeSkillRepository resumeSkillRepository;
    private final AIService aiService;
    private final NotificationService notificationService;
    private final PDFParser pdfParser;

    @Value("${upload.directory}")
    private String uploadDir;

    @Override
    public CandidateProfileResponse getCandidateProfile(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.USER_NOT_FOUND));
        CandidateProfile profile = candidateProfileRepository.findByUser_Id(userId)
                .orElse(new CandidateProfile());
        return CandidateProfileResponse.builder()
                .id(profile.getId())
                .userId(userId)
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .profileImageUrl(user.getProfileImageUrl())
                .headline(profile.getHeadline())
                .currentEducation(profile.getCurrentEducation())
                .university(profile.getUniversity())
                .graduationYear(profile.getGraduationYear())
                .experienceLevel(profile.getExperienceLevel())
                .currentCompany(profile.getCurrentCompany())
                .yearsOfExperience(profile.getYearsOfExperience())
                .expectedSalary(profile.getExpectedSalary())
                .preferredLocation(profile.getPreferredLocation())
                .linkedinUrl(profile.getLinkedinUrl())
                .githubUrl(profile.getGithubUrl())
                .portfolioUrl(profile.getPortfolioUrl())
                .bio(profile.getBio())
                .build();
    }

    @Override
    @Transactional
    public CandidateProfileResponse updateCandidateProfile(Long userId, CandidateProfileRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.USER_NOT_FOUND));
        CandidateProfile profile = candidateProfileRepository.findByUser_Id(userId)
                .orElse(CandidateProfile.builder().user(user).build());

        profile.setHeadline(request.getHeadline());
        profile.setCurrentEducation(request.getCurrentEducation());
        profile.setUniversity(request.getUniversity());
        profile.setGraduationYear(request.getGraduationYear());
        profile.setExperienceLevel(request.getExperienceLevel());
        profile.setCurrentCompany(request.getCurrentCompany());
        profile.setYearsOfExperience(request.getYearsOfExperience());
        profile.setExpectedSalary(request.getExpectedSalary());
        profile.setPreferredLocation(request.getPreferredLocation());
        profile.setLinkedinUrl(request.getLinkedinUrl());
        profile.setGithubUrl(request.getGithubUrl());
        profile.setPortfolioUrl(request.getPortfolioUrl());
        profile.setBio(request.getBio());

        candidateProfileRepository.save(profile);
        return getCandidateProfile(userId);
    }

    @Override
    @Transactional
    public ResumeResponse uploadResume(Long userId, MultipartFile file) throws IOException {
        // Validate file
        if (file.isEmpty()) {
            throw new BadRequestException("File is empty");
        }
        if (!AppConstants.RESUME_MIME_TYPE.equals(file.getContentType())) {
            throw new BadRequestException(ErrorMessages.INVALID_FILE_TYPE);
        }
        if (file.getSize() > AppConstants.MAX_RESUME_SIZE) {
            throw new BadRequestException(ErrorMessages.FILE_TOO_LARGE);
        }

        User candidate = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.USER_NOT_FOUND));

        // Create directory if not exists
        Path uploadPath = Paths.get(uploadDir, "resumes");
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        // Generate unique filename
        String originalFileName = file.getOriginalFilename();
        String fileExtension = originalFileName.substring(originalFileName.lastIndexOf("."));
        String storedFileName = UUID.randomUUID() + fileExtension;
        Path filePath = uploadPath.resolve(storedFileName);
        Files.copy(file.getInputStream(), filePath);

        // Parse PDF and extract text
        String extractedText = pdfParser.extractText(file.getInputStream());

        // Deactivate previous active resume
        resumeRepository.findByCandidate_IdAndActiveTrue(userId)
                .ifPresent(r -> { r.setActive(false); resumeRepository.save(r); });

        // Save resume
        Resume resume = Resume.builder()
                .candidate(candidate)
                .originalFileName(originalFileName)
                .storedFileName(storedFileName)
                .filePath(filePath.toString())
                .fileSize(file.getSize())
                .mimeType(file.getContentType())
                .extractedText(extractedText)
                .uploadDate(LocalDateTime.now())
                .active(true)
                .build();
        resume = resumeRepository.save(resume);

        // Extract skills via AI
        List<String> skills = aiService.extractSkills(extractedText);
        for (String skill : skills) {
            ResumeSkill resumeSkill = ResumeSkill.builder()
                    .resume(resume)
                    .skillName(skill)
                    .confidenceScore(0.8) // placeholder
                    .build();
            resumeSkillRepository.save(resumeSkill);
        }

        // Trigger analysis asynchronously? We'll do it inline for simplicity.
        // Actually we'll analyze now.
        analyzeResume(resume.getId(), null);

        notificationService.createNotification(userId, "Resume Uploaded",
                "Your resume '" + originalFileName + "' has been uploaded and is being analyzed.",
                NotificationType.RESUME_UPLOADED);

        return ResumeResponse.builder()
                .id(resume.getId())
                .originalFileName(originalFileName)
                .storedFileName(storedFileName)
                .fileSize(file.getSize())
                .mimeType(file.getContentType())
                .active(true)
                .uploadDate(resume.getUploadDate())
                .build();
    }

    @Override
    public List<ResumeResponse> getResumeHistory(Long userId) {
        return resumeRepository.findByCandidate_IdOrderByUploadDateDesc(userId)
                .stream()
                .map(r -> ResumeResponse.builder()
                        .id(r.getId())
                        .originalFileName(r.getOriginalFileName())
                        .storedFileName(r.getStoredFileName())
                        .fileSize(r.getFileSize())
                        .mimeType(r.getMimeType())
                        .active(r.isActive())
                        .uploadDate(r.getUploadDate())
                        .build())
                .collect(Collectors.toList());
    }

    @Override
    public ResumeResponse getActiveResume(Long userId) {
        Resume resume = resumeRepository.findByCandidate_IdAndActiveTrue(userId)
                .orElseThrow(() -> new ResourceNotFoundException("No active resume found"));
        return ResumeResponse.builder()
                .id(resume.getId())
                .originalFileName(resume.getOriginalFileName())
                .storedFileName(resume.getStoredFileName())
                .fileSize(resume.getFileSize())
                .mimeType(resume.getMimeType())
                .active(true)
                .uploadDate(resume.getUploadDate())
                .build();
    }

    @Override
    public ResumeResponse getResumeById(Long resumeId) {
        Resume resume = resumeRepository.findById(resumeId)
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.RESUME_NOT_FOUND));
        return ResumeResponse.builder()
                .id(resume.getId())
                .originalFileName(resume.getOriginalFileName())
                .storedFileName(resume.getStoredFileName())
                .fileSize(resume.getFileSize())
                .mimeType(resume.getMimeType())
                .active(resume.isActive())
                .uploadDate(resume.getUploadDate())
                .build();
    }

    @Override
    @Transactional
    public void deleteResume(Long resumeId, Long userId) {
        Resume resume = resumeRepository.findById(resumeId)
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.RESUME_NOT_FOUND));
        if (!resume.getCandidate().getId().equals(userId)) {
            throw new BadRequestException(ErrorMessages.UNAUTHORIZED);
        }
        // Delete analysis and skills first (cascade will handle if mapped, but we delete explicitly)
        resumeAnalysisRepository.findByResume_Id(resumeId).ifPresent(resumeAnalysisRepository::delete);
        resumeSkillRepository.deleteAll(resume.getSkills());
        // Delete file
        try {
            Files.deleteIfExists(Paths.get(resume.getFilePath()));
        } catch (IOException e) {
            log.warn("Failed to delete resume file: {}", resume.getFilePath());
        }
        resumeRepository.delete(resume);
    }

    @Override
    @Transactional
    public ResumeAnalysisResponse analyzeResume(Long resumeId, Long jobId) {
        Resume resume = resumeRepository.findById(resumeId)
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.RESUME_NOT_FOUND));
        // Check if analysis exists and resume content unchanged? For simplicity, always regenerate.
        String jobDescription = null;
        if (jobId != null) {
            Job job = jobRepository.findById(jobId)
                    .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.JOB_NOT_FOUND));
            jobDescription = job.getDescription();
        }
        // Call AI
        ResumeAnalysis analysis = aiService.analyzeResume(resume, jobDescription);
        analysis.setResume(resume);
        analysis.setAnalyzedAt(LocalDateTime.now());
        // Save or update
        ResumeAnalysis existing = resumeAnalysisRepository.findByResume_Id(resumeId).orElse(null);
        if (existing != null) {
            existing.setAtsScore(analysis.getAtsScore());
            existing.setStrengths(analysis.getStrengths());
            existing.setWeaknesses(analysis.getWeaknesses());
            existing.setMissingSkills(analysis.getMissingSkills());
            existing.setImprovementSuggestions(analysis.getImprovementSuggestions());
            existing.setSummary(analysis.getSummary());
            existing.setAnalyzedAt(analysis.getAnalyzedAt());
            analysis = existing;
        }
        resumeAnalysisRepository.save(analysis);

        notificationService.createNotification(resume.getCandidate().getId(), "Resume Analyzed",
                "Your resume has been analyzed. ATS Score: " + analysis.getAtsScore(),
                NotificationType.RESUME_ANALYZED);

        return mapToAnalysisResponse(analysis);
    }

    @Override
    public ResumeAnalysisResponse getResumeAnalysis(Long resumeId) {
        ResumeAnalysis analysis = resumeAnalysisRepository.findByResume_Id(resumeId)
                .orElseThrow(() -> new ResourceNotFoundException("Analysis not found for this resume"));
        return mapToAnalysisResponse(analysis);
    }

    private ResumeAnalysisResponse mapToAnalysisResponse(ResumeAnalysis analysis) {
        return ResumeAnalysisResponse.builder()
                .atsScore(analysis.getAtsScore())
                .strengths(analysis.getStrengths())
                .weaknesses(analysis.getWeaknesses())
                .missingSkills(analysis.getMissingSkills())
                .improvementSuggestions(analysis.getImprovementSuggestions())
                .summary(analysis.getSummary())
                .analyzedAt(analysis.getAnalyzedAt())
                .build();
    }

    // We need jobRepository injected; add it:
    private final JobRepository jobRepository;
}