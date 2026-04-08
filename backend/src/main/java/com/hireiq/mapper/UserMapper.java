package com.hireiq.mapper;

import com.hireiq.dto.response.AuthResponse;
import com.hireiq.dto.response.CandidateProfileResponse;
import com.hireiq.dto.response.RecruiterProfileResponse;
import com.hireiq.entity.User;
import com.hireiq.entity.CandidateProfile;
import com.hireiq.entity.RecruiterProfile;
import com.hireiq.dto.response.CompanyResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.factory.Mappers;

@Mapper
public interface UserMapper {
    UserMapper INSTANCE = Mappers.getMapper(UserMapper.class);

    // For AuthResponse.UserDto – we can manually set role
    default AuthResponse.UserDto toUserDto(User user) {
        if (user == null) return null;
        return AuthResponse.UserDto.builder()
                .id(user.getId())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .role(user.getRole().getName().name())
                .profileImageUrl(user.getProfileImageUrl())
                .emailVerified(user.isEmailVerified())
                .build();
    }

    // For CandidateProfileResponse – we can do manual mapping
    default CandidateProfileResponse toCandidateProfileResponse(User user, CandidateProfile profile) {
        if (user == null) return null;
        return CandidateProfileResponse.builder()
                .userId(user.getId())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .profileImageUrl(user.getProfileImageUrl())
                .id(profile != null ? profile.getId() : null)
                .headline(profile != null ? profile.getHeadline() : null)
                .currentEducation(profile != null ? profile.getCurrentEducation() : null)
                .university(profile != null ? profile.getUniversity() : null)
                .graduationYear(profile != null ? profile.getGraduationYear() : null)
                .experienceLevel(profile != null ? profile.getExperienceLevel() : null)
                .currentCompany(profile != null ? profile.getCurrentCompany() : null)
                .yearsOfExperience(profile != null ? profile.getYearsOfExperience() : null)
                .expectedSalary(profile != null ? profile.getExpectedSalary() : null)
                .preferredLocation(profile != null ? profile.getPreferredLocation() : null)
                .linkedinUrl(profile != null ? profile.getLinkedinUrl() : null)
                .githubUrl(profile != null ? profile.getGithubUrl() : null)
                .portfolioUrl(profile != null ? profile.getPortfolioUrl() : null)
                .bio(profile != null ? profile.getBio() : null)
                .build();
    }

    // Similar for RecruiterProfileResponse
    default RecruiterProfileResponse toRecruiterProfileResponse(User user, RecruiterProfile profile, CompanyResponse company) {
        if (user == null) return null;
        return RecruiterProfileResponse.builder()
                .userId(user.getId())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .designation(profile != null ? profile.getDesignation() : null)
                .bio(profile != null ? profile.getBio() : null)
                .company(company)
                .id(profile != null ? profile.getId() : null)
                .build();
    }
}