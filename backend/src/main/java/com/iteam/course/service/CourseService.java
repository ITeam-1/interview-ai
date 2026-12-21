package com.iteam.course.service;

import com.iteam.auth.entity.User;
import com.iteam.auth.repository.UserRepository;
import com.iteam.common.exception.ForbiddenException;
import com.iteam.common.exception.ResourceAlreadyExistsException;
import com.iteam.common.exception.ResourceNotFoundException;
import com.iteam.course.dto.QuestionDtos.*;
import com.iteam.course.dto.TaskDtos.*;
import com.iteam.course.entity.*;
import com.iteam.course.repository.CodingTaskRepository;
import com.iteam.course.repository.InterviewQuestionRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CourseService {

    private final InterviewQuestionRepository questionRepository;
    private final CodingTaskRepository taskRepository;
    private final UserRepository userRepository;

    public CourseService(
            InterviewQuestionRepository questionRepository,
            CodingTaskRepository taskRepository,
            UserRepository userRepository) {
        this.questionRepository = questionRepository;
        this.taskRepository = taskRepository;
        this.userRepository = userRepository;
    }

    // --- ВОПРОСЫ ---
    @Transactional(readOnly = true)
    public Page<QuestionResponse> getQuestions(String category, Difficulty difficulty, Pageable pageable) {
        Page<InterviewQuestion> page;
        if (category != null && !category.isBlank() && difficulty != null) {
            page = questionRepository.findByCategoryIgnoreCaseAndDifficulty(category.trim(), difficulty, pageable);
        } else if (category != null && !category.isBlank()) {
            page = questionRepository.findByCategoryIgnoreCase(category.trim(), pageable);
        } else if (difficulty != null) {
            page = questionRepository.findByDifficulty(difficulty, pageable);
        } else {
            page = questionRepository.findAll(pageable);
        }
        return page.map(this::toQuestionResponse);
    }

    @Transactional(readOnly = true)
    public QuestionResponse getQuestionById(Long id) {
        InterviewQuestion q = questionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found: " + id));
        return toQuestionResponse(q);
    }

    @Transactional(readOnly = true)
    public List<String> getCategories() {
        return questionRepository.findAllCategories();
    }

    @Transactional
    public QuestionResponse createQuestion(Long adminId, CreateQuestionRequest req) {
        checkAdmin(adminId);
        InterviewQuestion q = new InterviewQuestion();
        q.setCategory(req.category().trim());
        q.setDifficulty(req.difficulty());
        q.setQuestionText(req.questionText().trim());
        q.setCorrectAnswer(req.correctAnswer().trim());
        q.setExplanation(req.explanation().trim());
        return toQuestionResponse(questionRepository.save(q));
    }

    // --- ЗАДАЧИ ---
    @Transactional(readOnly = true)
    public Page<TaskSummaryResponse> getTasks(String category, Difficulty difficulty, Pageable pageable) {
        Page<CodingTask> page;
        if (category != null && !category.isBlank()) {
            page = taskRepository.findByCategoryIgnoreCase(category.trim(), pageable);
        } else if (difficulty != null) {
            page = taskRepository.findByDifficulty(difficulty, pageable);
        } else {
            page = taskRepository.findAll(pageable);
        }
        return page.map(t -> new TaskSummaryResponse(t.getId(), t.getTitle(), t.getSlug(), t.getCategory(), t.getDifficulty()));
    }

    @Transactional(readOnly = true)
    public TaskDetailResponse getTaskBySlug(String slug) {
        CodingTask task = taskRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found: " + slug));

        List<TestCaseDto> examples = task.getTestCases().stream()
                .filter(tc -> !tc.isHidden())
                .map(tc -> new TestCaseDto(tc.getInputData(), tc.getExpectedOutput(), false))
                .toList();

        return new TaskDetailResponse(
                task.getId(), task.getTitle(), task.getSlug(), task.getCategory(),
                task.getDifficulty(), task.getDescription(), task.getStarterCode(), examples
        );
    }

    // Отдельный метод получения эталонного решения и обоснования (когда юзер нажал "Показать разбор")
    @Transactional(readOnly = true)
    public TaskSolutionResponse getTaskSolutionAndExplanation(Long taskId) {
        CodingTask task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found: " + taskId));
        return new TaskSolutionResponse(task.getId(), task.getReferenceSolution(), task.getExplanation());
    }

    @Transactional
    public TaskDetailResponse createTask(Long adminId, CreateTaskRequest req) {
        checkAdmin(adminId);
        if (taskRepository.existsBySlug(req.slug().trim())) {
            throw new ResourceAlreadyExistsException("Task with slug already exists: " + req.slug());
        }

        CodingTask task = new CodingTask();
        task.setTitle(req.title().trim());
        task.setSlug(req.slug().trim());
        task.setCategory(req.category().trim());
        task.setDifficulty(req.difficulty());
        task.setDescription(req.description());
        task.setStarterCode(req.starterCode());
        task.setReferenceSolution(req.referenceSolution());
        task.setExplanation(req.explanation());

        if (req.testCases() != null) {
            for (TestCaseDto tcDto : req.testCases()) {
                TestCase tc = new TestCase();
                tc.setInputData(tcDto.inputData());
                tc.setExpectedOutput(tcDto.expectedOutput());
                tc.setHidden(tcDto.hidden());
                task.addTestCase(tc);
            }
        }

        CodingTask saved = taskRepository.save(task);
        return getTaskBySlug(saved.getSlug());
    }

    public void checkAdmin(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        if (!"ADMIN".equalsIgnoreCase(user.getRole())) {
            throw new ForbiddenException("Admin role required");
        }
    }

    private QuestionResponse toQuestionResponse(InterviewQuestion q) {
        return new QuestionResponse(
                q.getId(), q.getCategory(), q.getDifficulty(),
                q.getQuestionText(), q.getCorrectAnswer(), q.getExplanation()
        );
    }
}
