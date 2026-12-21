package com.iteam.course.dto;

import com.iteam.course.entity.Difficulty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.List;

public class TaskDtos {

    public record TestCaseDto(String inputData, String expectedOutput, boolean hidden) {}

    public record TaskSummaryResponse(
            Long id,
            String title,
            String slug,
            String category,
            Difficulty difficulty
    ) {}

    public record TaskDetailResponse(
            Long id,
            String title,
            String slug,
            String category,
            Difficulty difficulty,
            String description,
            String starterCode,
            List<TestCaseDto> publicExamples
    ) {}

    public record TaskSolutionResponse(
            Long taskId,
            String referenceSolution,
            String explanation
    ) {}

    public record CreateTaskRequest(
            @NotBlank String title,
            @NotBlank String slug,
            @NotBlank String category,
            @NotNull Difficulty difficulty,
            @NotBlank String description,
            String starterCode,
            String referenceSolution,
            @NotBlank String explanation,
            List<TestCaseDto> testCases
    ) {}
}
