package com.hireiq.constant;

public final class ErrorMessages {

    private ErrorMessages() {}

    public static final String USER_NOT_FOUND = "User not found";
    public static final String EMAIL_ALREADY_EXISTS = "Email already registered";
    public static final String INVALID_CREDENTIALS = "Invalid email or password";
    public static final String ACCOUNT_NOT_VERIFIED = "Account not verified. Please check your email.";
    public static final String TOKEN_EXPIRED = "Token has expired";
    public static final String INVALID_TOKEN = "Invalid token";
    public static final String JOB_NOT_FOUND = "Job not found";
    public static final String RESUME_NOT_FOUND = "Resume not found";
    public static final String APPLICATION_NOT_FOUND = "Application not found";
    public static final String DUPLICATE_APPLICATION = "You have already applied for this job";
    public static final String DUPLICATE_BOOKMARK = "Job already bookmarked";
    public static final String UNAUTHORIZED = "Unauthorized access";
    public static final String FORBIDDEN = "Access denied";
    public static final String FILE_TOO_LARGE = "File size exceeds maximum limit";
    public static final String INVALID_FILE_TYPE = "Only PDF files are allowed";
    public static final String AI_SERVICE_ERROR = "AI service temporarily unavailable";
    public static final String INTERVIEW_NOT_FOUND = "Interview not found";
    public static final String INVALID_STATUS_TRANSITION = "Invalid application status transition";
}