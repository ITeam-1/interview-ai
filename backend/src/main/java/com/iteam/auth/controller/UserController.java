
package com.iteam.auth.controller;

import com.iteam.auth.dto.RegisterRequest;
import com.iteam.auth.dto.RegisterResponse;
import com.iteam.auth.entity.User;
import com.iteam.auth.service.UserService;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.iteam.auth.dto.LoginRequest;
import com.iteam.auth.dto.LoginResponse;

import com.iteam.auth.dto.CurrentUserResponse;
import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/auth")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<RegisterResponse> register(
            @Valid @RequestBody RegisterRequest request
    ) {
        User user = userService.registerUser(request);

        String token = userService.generateToken(user);

        RegisterResponse response = new RegisterResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                token,
                "Bearer"
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }


    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @Valid @RequestBody LoginRequest request
    ) {
        String token = userService.loginUser(
                request.email(),
                request.password()
        );

        LoginResponse response = new LoginResponse(
                token,
                "Bearer"
        );

        return ResponseEntity.ok(response);
    }

    @GetMapping("/me")
    public ResponseEntity<CurrentUserResponse> getCurrentUser(
            Authentication authentication
    ) {
        Long userId = (Long) authentication.getPrincipal();

        User user = userService.getCurrentUser(userId);

        CurrentUserResponse response = new CurrentUserResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getRole()
        );

        return ResponseEntity.ok(response);
    }
}
