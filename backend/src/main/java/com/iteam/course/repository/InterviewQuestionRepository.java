package com.iteam.course.repository;

import com.iteam.course.entity.Difficulty;
import com.iteam.course.entity.InterviewQuestion;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InterviewQuestionRepository extends JpaRepository<InterviewQuestion, Long> {
    Page<InterviewQuestion> findByCategoryIgnoreCase(String category, Pageable pageable);
    Page<InterviewQuestion> findByDifficulty(Difficulty difficulty, Pageable pageable);
    Page<InterviewQuestion> findByCategoryIgnoreCaseAndDifficulty(String category, Difficulty difficulty, Pageable pageable);
    boolean existsByQuestionTextIgnoreCase(String questionText);

    @Query("SELECT DISTINCT q.category FROM InterviewQuestion q")
    List<String> findAllCategories();
}
