package com.iteam.auth.dto;

public record LoginResponse(
        String accessToken,
        String tokenType
) {}