package com.hireiq.repository;

import com.hireiq.entity.Interview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InterviewRepository extends JpaRepository<Interview, Long> {
    List<Interview> findByCandidate_Id(Long candidateId);
    List<Interview> findByApplication_Id(Long applicationId);
}