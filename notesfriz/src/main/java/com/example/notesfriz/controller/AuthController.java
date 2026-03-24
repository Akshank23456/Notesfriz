package com.example.notesfriz.controller;

import com.example.notesfriz.dto.AuthDTOs.AuthResponse;
import com.example.notesfriz.dto.AuthDTOs.LoginRequest;
import com.example.notesfriz.dto.AuthDTOs.SignupRequest;
import com.example.notesfriz.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/signup")
    public ResponseEntity<AuthResponse> signup(@RequestBody SignupRequest req) {
        return ResponseEntity.ok(authService.signup(req));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest req) {
        return ResponseEntity.ok(authService.login(req));
    }
}
