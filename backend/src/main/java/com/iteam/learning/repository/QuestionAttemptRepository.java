package com.iteam.learning.repository;

import com.iteam.learning.entity.QuestionAttempt;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QuestionAttemptRepository extends JpaRepository<QuestionAttempt, Long> {

    List<QuestionAttempt> findByUserIdOrderByCreatedAt(Long userId);
}
