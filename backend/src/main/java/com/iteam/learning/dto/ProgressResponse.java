package com.iteam.learning.dto;

import java.util.List;

public record ProgressResponse(
        int percent,
        int answered,
        int interviews,
        Double averageScore,
        int practiceDays,
        List<DayScore> chart,
        List<TopicScore> strong,
        List<TopicScore> weak
) {}
