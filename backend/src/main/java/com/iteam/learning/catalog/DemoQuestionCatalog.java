package com.iteam.learning.catalog;

import org.springframework.stereotype.Component;

import java.util.Map;

@Component
public class DemoQuestionCatalog implements QuestionCatalog {

    @Override
    public Map<String, String> topicsById() {
        return Map.of(
                "q1", "Python",
                "q2", "Алгоритмы",
                "q3", "SQL",
                "q4", "System Design",
                "q5", "Frontend",
                "q6", "Linux",
                "q7", "SQL",
                "q8", "Java"
        );
    }
}
