package com.iteam.storage.controller;

import com.iteam.storage.service.AvatarService;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@RestController
@RequestMapping("/storage/avatar")
public class AvatarController {

    private final AvatarService avatarService;

    public AvatarController(AvatarService avatarService) {
        this.avatarService = avatarService;
    }

    @PostMapping
    public ResponseEntity<String> uploadAvatar(
            Authentication authentication,
            @RequestParam("file") MultipartFile file
    ) throws IOException {
        Long userId = (Long) authentication.getPrincipal();

        String avatarUrl = avatarService.uploadAvatar(userId, file);

        return ResponseEntity.ok(avatarUrl);
    }

    @GetMapping("/{userId}")
    public ResponseEntity<Resource> getAvatar(
            @PathVariable Long userId
    ) throws IOException {
        Resource avatar = avatarService.getAvatar(userId);
        String contentType = avatarService.getAvatarContentType(userId);

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType))
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .body(avatar);
    }

    @DeleteMapping
    public ResponseEntity<Void> deleteAvatar(
            Authentication authentication
    ) throws IOException {
        Long userId = (Long) authentication.getPrincipal();

        avatarService.deleteAvatar(userId);

        return ResponseEntity.noContent().build();
    }
}