package com.iteam.learning.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "question_attempts")
public class QuestionAttempt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "question_id", nullable = false)
    private String questionId;

    private String topic;

    @Column(nullable = false)
    private int score;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    protected QuestionAttempt() {}

    public QuestionAttempt(Long userId, String questionId, String topic, int score) {
        this.userId = userId;
        this.questionId = questionId;
        this.topic = topic;
        this.score = score;
        this.createdAt = Instant.now();
    }

    public String getQuestionId() { return questionId; }
    public String getTopic() { return topic; }
    public int getScore() { return score; }
    public Instant getCreatedAt() { return createdAt; }
}
