package com.drivex.server.controller;

import com.drivex.server.dto.AdminLoginRequest;
import com.drivex.server.dto.LoginRequest;
import com.drivex.server.dto.ProfileUpdateRequest;
import com.drivex.server.dto.UserRequest;
import com.drivex.server.dto.UserResponse;
import com.drivex.server.entity.User;
import com.drivex.server.service.AuthService;
import jakarta.validation.Valid;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/signup")
    public ResponseEntity<UserResponse> signup(@Valid @RequestBody UserRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(new UserResponse(authService.register(request)));
    }

    @PostMapping("/login")
    public UserResponse login(@Valid @RequestBody LoginRequest request) {
        User user = authService.login(request.getEmail(), request.getPassword());
        return new UserResponse(user);
    }

    @GetMapping("/profile/{userId}")
    public UserResponse getProfile(@PathVariable Long userId) {
        return new UserResponse(authService.getProfile(userId));
    }

    @PutMapping("/profile/{userId}")
    public UserResponse updateProfile(
        @PathVariable Long userId,
        @Valid @RequestBody ProfileUpdateRequest request
    ) {
        return new UserResponse(authService.updateProfile(userId, request));
    }

    @GetMapping("/users/count")
    public Map<String, Long> getRegisteredUserCount() {
        return Map.of("count", authService.getRegisteredUserCount());
    }

    @PostMapping("/admin/login")
    public Map<String, String> adminLogin(@Valid @RequestBody AdminLoginRequest request) {
        if (!authService.adminLogin(request.getIdentifier(), request.getPassword())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid admin username/email or password.");
        }
        return Map.of("message", "Admin login successful.");
    }
}
