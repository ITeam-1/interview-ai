package com.iteam.course.service;

import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;
import com.iteam.course.dto.QuestionDtos.CreateQuestionRequest;
import com.iteam.course.dto.QuestionDtos.ParseResultResponse;
import com.iteam.course.entity.Difficulty;
import com.iteam.course.entity.InterviewQuestion;
import com.iteam.course.repository.InterviewQuestionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class QuestionParserService {

    private final InterviewQuestionRepository questionRepository;
    private final ObjectMapper objectMapper;

    // Регулярное выражение для парсинга Markdown-файлов с вопросами
    // Формат блока:
    // ### [Java Core] [JUNIOR] Что такое JVM?
    // **Ответ:** Виртуальная машина Java...
    // **Обоснование:** Она позволяет запускать байт-код...
    private static final Pattern MD_BLOCK_PATTERN = Pattern.compile(
            "###\\s*\\[(.*?)\\]\\s*\\[(.*?)\\]\\s*(.*?)\\R+" +
                    "\\*\\*Ответ:\\*\\*\\s*(.*?)\\R+" +
                    "\\*\\*Обоснование:\\*\\*\\s*(.*?)(?=\\R###|$)",
            Pattern.DOTALL
    );

    public QuestionParserService(InterviewQuestionRepository questionRepository, ObjectMapper objectMapper) {
        this.questionRepository = questionRepository;
        this.objectMapper = objectMapper;
    }

    @Transactional
    public ParseResultResponse parseAndSaveFromFile(MultipartFile file) {
        try {
            String content = new String(file.getBytes(), StandardCharsets.UTF_8).trim();
            String filename = file.getOriginalFilename() != null ? file.getOriginalFilename().toLowerCase() : "";

            List<CreateQuestionRequest> parsedList;
            if (filename.endsWith(".json") || content.startsWith("[")) {
                parsedList = objectMapper.readValue(content, new TypeReference<>() {});
            } else {
                parsedList = parseMarkdownText(content);
            }

            return saveQuestionsBatch(parsedList);
        } catch (Exception e) {
            throw new IllegalArgumentException("Ошибка парсинга файла: " + e.getMessage(), e);
        }
    }

    @Transactional
    public ParseResultResponse saveQuestionsBatch(List<CreateQuestionRequest> requests) {
        int saved = 0;
        int skipped = 0;

        for (CreateQuestionRequest req : requests) {
            String cleanQuestion = req.questionText().trim();
            if (questionRepository.existsByQuestionTextIgnoreCase(cleanQuestion)) {
                skipped++;
                continue;
            }

            InterviewQuestion q = new InterviewQuestion();
            q.setCategory(req.category().trim());
            q.setDifficulty(req.difficulty());
            q.setQuestionText(cleanQuestion);
            q.setCorrectAnswer(req.correctAnswer().trim());
            q.setExplanation(req.explanation().trim());

            questionRepository.save(q);
            saved++;
        }

        return new ParseResultResponse(requests.size(), saved, skipped);
    }

    private List<CreateQuestionRequest> parseMarkdownText(String markdown) {
        List<CreateQuestionRequest> result = new ArrayList<>();
        Matcher matcher = MD_BLOCK_PATTERN.matcher(markdown);

        while (matcher.find()) {
            String category = matcher.group(1).trim();
            Difficulty difficulty = parseDifficulty(matcher.group(2).trim());
            String questionText = matcher.group(3).trim();
            String answer = matcher.group(4).trim();
            String explanation = matcher.group(5).trim();

            result.add(new CreateQuestionRequest(category, difficulty, questionText, answer, explanation));
        }
        return result;
    }

    private Difficulty parseDifficulty(String raw) {
        try {
            return Difficulty.valueOf(raw.toUpperCase());
        } catch (IllegalArgumentException e) {
            return Difficulty.JUNIOR;
        }
    }
}
