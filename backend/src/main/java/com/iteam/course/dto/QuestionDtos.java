package com.iteam.course.dto;

import com.iteam.course.entity.Difficulty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class QuestionDtos {

    public record QuestionResponse(
            Long id,
            String category,
            Difficulty difficulty,
            String questionText,
            String correctAnswer,
            String explanation
    ) {}

    public record CreateQuestionRequest(
            @NotBlank String category,
            @NotNull Difficulty difficulty,
            @NotBlank String questionText,
            @NotBlank String correctAnswer,
            @NotBlank String explanation
    ) {}

    public record ParseResultResponse(
            int totalParsed,
            int savedCount,
            int skippedDuplicates
    ) {}
}
