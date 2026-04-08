package com.hireiq.constant;

public final class AppConstants {

    private AppConstants() {}

    public static final String ROLE_ADMIN = "ADMIN";
    public static final String ROLE_RECRUITER = "RECRUITER";
    public static final String ROLE_CANDIDATE = "CANDIDATE";

    public static final String DEFAULT_PAGE = "0";
    public static final String DEFAULT_SIZE = "10";
    public static final String DEFAULT_SORT = "createdAt";
    public static final String DEFAULT_DIRECTION = "DESC";

    public static final long ACCESS_TOKEN_EXPIRATION = 900;
    public static final long REFRESH_TOKEN_EXPIRATION = 604800;
    public static final long VERIFICATION_TOKEN_EXPIRATION = 86400;
    public static final long PASSWORD_RESET_TOKEN_EXPIRATION = 3600;

    public static final int MAX_RESUME_SIZE = 10 * 1024 * 1024; // 10 MB
    public static final String RESUME_MIME_TYPE = "application/pdf";
}