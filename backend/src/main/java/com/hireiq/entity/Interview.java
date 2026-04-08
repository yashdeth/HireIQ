package com.hireiq.entity;

import com.hireiq.enums.InterviewType;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "interviews")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Interview extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "application_id")
    private Application application;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "candidate_id", nullable = false)
    private User candidate;

    private String interviewTitle;

    private LocalDateTime generatedAt;

    private LocalDateTime completedAt;

    private Integer totalScore; // 0-100

    @Column(columnDefinition = "TEXT")
    private String overallFeedback;

    private Integer durationInMinutes;

    @Enumerated(EnumType.STRING)
    private InterviewType interviewType = InterviewType.GENERAL;

    @OneToMany(mappedBy = "interview", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<InterviewQuestion> questions = new ArrayList<>();
}