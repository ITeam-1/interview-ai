package com.iteam.course.repository;

import com.iteam.course.entity.CodingTask;
import com.iteam.course.entity.Difficulty;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CodingTaskRepository extends JpaRepository<CodingTask, Long> {
    Optional<CodingTask> findBySlug(String slug);
    boolean existsBySlug(String slug);
    Page<CodingTask> findByDifficulty(Difficulty difficulty, Pageable pageable);
    Page<CodingTask> findByCategoryIgnoreCase(String category, Pageable pageable);
}
