package com.hireiq.repository;

import com.hireiq.entity.Application;
import com.hireiq.enums.ApplicationStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.Optional;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {

    Page<Application> findByCandidate_Id(Long candidateId, Pageable pageable);

    Page<Application> findByJob_Id(Long jobId, Pageable pageable);

    Page<Application> findByJob_Recruiter_Id(Long recruiterId, Pageable pageable);

    Optional<Application> findByCandidate_IdAndJob_IdAndApplicationStatusNot(
            Long candidateId,
            Long jobId,
            ApplicationStatus status
    );

    boolean existsByCandidate_IdAndJob_IdAndApplicationStatusNot(
            Long candidateId,
            Long jobId,
            ApplicationStatus status
    );

    long countByJob_IdAndApplicationStatus(
            Long jobId,
            ApplicationStatus status
    );

    @Query("SELECT a FROM Application a WHERE a.job.recruiter.id = :recruiterId AND a.applicationStatus = :status")
    Page<Application> findByRecruiterAndStatus(
            @Param("recruiterId") Long recruiterId,
            @Param("status") ApplicationStatus status,
            Pageable pageable
    );

    @Query("SELECT COUNT(a) FROM Application a WHERE DATE(a.appliedAt) = :date")
    long countByAppliedAtDate(@Param("date") LocalDate date);

    long countByJob_Recruiter_Id(Long recruiterId);

    long countByJob_Recruiter_IdAndApplicationStatus(
            Long recruiterId,
            ApplicationStatus status
    );
}