package com.iteam.course.controller;

import com.iteam.course.dto.QuestionDtos.*;
import com.iteam.course.dto.TaskDtos.*;
import com.iteam.course.entity.Difficulty;
import com.iteam.course.service.CourseService;
import com.iteam.course.service.QuestionParserService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/course")
public class CourseController {

    private final CourseService courseService;
    private final QuestionParserService parserService;

    public CourseController(CourseService courseService, QuestionParserService parserService) {
        this.courseService = courseService;
        this.parserService = parserService;
    }

    // --- ВОПРОСЫ ---
    @GetMapping("/questions")
    public ResponseEntity<Page<QuestionResponse>> getQuestions(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Difficulty difficulty,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(courseService.getQuestions(category, difficulty, pageable));
    }

    @GetMapping("/questions/{id}")
    public ResponseEntity<QuestionResponse> getQuestion(@PathVariable Long id) {
        return ResponseEntity.ok(courseService.getQuestionById(id));
    }

    @GetMapping("/questions/categories")
    public ResponseEntity<List<String>> getCategories() {
        return ResponseEntity.ok(courseService.getCategories());
    }

    @PostMapping("/admin/questions")
    public ResponseEntity<QuestionResponse> createQuestion(
            @AuthenticationPrincipal Long adminId,
            @Valid @RequestBody CreateQuestionRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(courseService.createQuestion(adminId, request));
    }

    // --- ПАРСИНГ И ИМПОРТ БАЗЫ ВОПРОСОВ ---
    @PostMapping(value = "/admin/questions/parse-file", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ParseResultResponse> parseQuestionsFromFile(
            @AuthenticationPrincipal Long adminId,
            @RequestParam("file") MultipartFile file) {
        courseService.checkAdmin(adminId);
        return ResponseEntity.ok(parserService.parseAndSaveFromFile(file));
    }

    @PostMapping("/admin/questions/import-json")
    public ResponseEntity<ParseResultResponse> importQuestionsJson(
            @AuthenticationPrincipal Long adminId,
            @Valid @RequestBody List<CreateQuestionRequest> questions) {
        courseService.checkAdmin(adminId);
        return ResponseEntity.ok(parserService.saveQuestionsBatch(questions));
    }

    // --- ЗАДАЧИ ---
    @GetMapping("/tasks")
    public ResponseEntity<Page<TaskSummaryResponse>> getTasks(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Difficulty difficulty,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(courseService.getTasks(category, difficulty, pageable));
    }

    @GetMapping("/tasks/{slug}")
    public ResponseEntity<TaskDetailResponse> getTask(@PathVariable String slug) {
        return ResponseEntity.ok(courseService.getTaskBySlug(slug));
    }

    @GetMapping("/tasks/{id}/solution")
    public ResponseEntity<TaskSolutionResponse> getTaskSolution(@PathVariable Long id) {
        return ResponseEntity.ok(courseService.getTaskSolutionAndExplanation(id));
    }

    @PostMapping("/admin/tasks")
    public ResponseEntity<TaskDetailResponse> createTask(
            @AuthenticationPrincipal Long adminId,
            @Valid @RequestBody CreateTaskRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(courseService.createTask(adminId, request));
    }
}
