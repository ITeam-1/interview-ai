package com.iteam.auth.dto;

public record CurrentUserResponse(
        Long id,
        String username,
        String email,
        String role
) {}