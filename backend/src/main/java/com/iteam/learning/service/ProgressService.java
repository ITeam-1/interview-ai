package com.iteam.learning.service;

import com.iteam.learning.catalog.QuestionCatalog;
import com.iteam.learning.dto.*;
import com.iteam.learning.entity.QuestionAttempt;
import com.iteam.learning.repository.QuestionAttemptRepository;
import org.springframework.stereotype.Service;
import java.time.*;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class ProgressService {

    private final QuestionAttemptRepository repository;
    private final QuestionCatalog catalog;

    public ProgressService(QuestionAttemptRepository repository, QuestionCatalog catalog) {
        this.repository = repository;
        this.catalog = catalog;
    }

    public boolean saveAnswer(Long userId, String questionId, int score) {
        String topic = catalog.topicsById().get(questionId);
        if (topic == null) {
            return false;
        }
        repository.save(new QuestionAttempt(userId, questionId, topic, score));
        return true;
    }

    public ProgressResponse getProgress(Long userId, Integer days) {
        Set<String> ids = catalog.topicsById().keySet();
        List<QuestionAttempt> attempts = repository.findByUserIdOrderByCreatedAt(userId);

        int answered = (int) attempts.stream()
                .map(QuestionAttempt::getQuestionId)
                .filter(ids::contains)
                .distinct()
                .count();
        int percent = ids.isEmpty() ? 0 : answered * 100 / ids.size();

        Double average = attempts.isEmpty() ? null
                : round(attempts.stream().mapToInt(QuestionAttempt::getScore).average().getAsDouble());

        int practiceDays = (int) attempts.stream().map(this::date).distinct().count();

        Instant from = days == null ? Instant.EPOCH : Instant.now().minus(Duration.ofDays(days));
        List<DayScore> chart = attempts.stream()
                .filter(a -> a.getCreatedAt().isAfter(from))
                .collect(Collectors.groupingBy(this::date, TreeMap::new,
                        Collectors.averagingInt(QuestionAttempt::getScore)))
                .entrySet().stream()
                .map(e -> new DayScore(e.getKey(), round(e.getValue())))
                .toList();

        List<TopicScore> byTopic = attempts.stream()
                .filter(a -> a.getTopic() != null)
                .collect(Collectors.groupingBy(QuestionAttempt::getTopic,
                        Collectors.averagingInt(QuestionAttempt::getScore)))
                .entrySet().stream()
                .map(e -> new TopicScore(e.getKey(), round(e.getValue())))
                .toList();

        List<TopicScore> strong = byTopic.stream().filter(t -> t.score() >= 7).toList();
        List<TopicScore> weak = byTopic.stream().filter(t -> t.score() < 7).toList();

        return new ProgressResponse(percent, answered, 0, average, practiceDays, chart, strong, weak);
    }

    private LocalDate date(QuestionAttempt attempt) {
        return LocalDate.ofInstant(attempt.getCreatedAt(), ZoneOffset.UTC);
    }

    private static double round(double value) {
        return Math.round(value * 10) / 10.0;
    }
}