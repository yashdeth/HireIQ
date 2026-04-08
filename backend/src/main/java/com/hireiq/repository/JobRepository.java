package com.hireiq.repository;

import com.hireiq.entity.Job;
import com.hireiq.enums.JobStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobRepository extends JpaRepository<Job, Long> {
    Page<Job> findByStatus(JobStatus status, Pageable pageable);
    Page<Job> findByRecruiter_Id(Long recruiterId, Pageable pageable);
    Page<Job> findByCompany_Id(Long companyId, Pageable pageable);

    @Query("SELECT j FROM Job j WHERE " +
           "(:keyword IS NULL OR LOWER(j.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(j.description) LIKE LOWER(CONCAT('%', :keyword, '%'))) AND " +
           "(:location IS NULL OR LOWER(j.location) LIKE LOWER(CONCAT('%', :location, '%'))) AND " +
           "(:employmentType IS NULL OR j.employmentType = :employmentType) AND " +
           "(:status IS NULL OR j.status = :status)")
    Page<Job> searchJobs(@Param("keyword") String keyword,
                         @Param("location") String location,
                         @Param("employmentType") String employmentType,
                         @Param("status") JobStatus status,
                         Pageable pageable);
       long countByRecruiter_Id(Long recruiterId);
       long countByRecruiter_IdAndStatus(Long recruiterId, JobStatus status);
       long countByStatus(JobStatus status);
}

