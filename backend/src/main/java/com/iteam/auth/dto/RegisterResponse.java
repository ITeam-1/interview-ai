package com.iteam.auth.dto;

public record RegisterResponse(
        Long id,
        String username,
        String email,
        String accessToken,
        String tokenType
) {}