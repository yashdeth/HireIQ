package com.hireiq.repository;

import com.hireiq.entity.JobBookmark;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface JobBookmarkRepository extends JpaRepository<JobBookmark, Long> {
    List<JobBookmark> findByCandidate_Id(Long candidateId);
    Optional<JobBookmark> findByCandidate_IdAndJob_Id(Long candidateId, Long jobId);
    boolean existsByCandidate_IdAndJob_Id(Long candidateId, Long jobId);
    void deleteByCandidate_IdAndJob_Id(Long candidateId, Long jobId);
}