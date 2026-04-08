package com.hireiq.repository;

import com.hireiq.entity.Resume;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ResumeRepository extends JpaRepository<Resume, Long> {
    List<Resume> findByCandidate_IdOrderByUploadDateDesc(Long candidateId);
    Optional<Resume> findByCandidate_IdAndActiveTrue(Long candidateId);
    long countByCandidate_Id(Long candidateId);
}