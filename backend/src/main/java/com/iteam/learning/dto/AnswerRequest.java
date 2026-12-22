package com.iteam.learning.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;

public record AnswerRequest(@Min(1) @Max(10) int score) {}