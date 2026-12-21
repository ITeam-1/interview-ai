package com.iteam.learning.controller;

import com.iteam.learning.dto.AnswerRequest;
import com.iteam.learning.dto.ProgressResponse;
import com.iteam.learning.service.ProgressService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/progress")
public class ProgressController {

    private final ProgressService progressService;

    public ProgressController(ProgressService progressService) {
        this.progressService = progressService;
    }

    @GetMapping
    public ProgressResponse getProgress(@RequestParam(required = false) Integer days,
                                        Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        return progressService.getProgress(userId, days);
    }

    @PostMapping("/questions/{questionId}")
    public ResponseEntity<Void> saveAnswer(@PathVariable String questionId,
                                           @Valid @RequestBody AnswerRequest request,
                                           Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        boolean saved = progressService.saveAnswer(userId, questionId, request.score());
        return saved ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }
}
