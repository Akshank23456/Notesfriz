package com.example.notesfriz.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

public class AuthDTOs {

    @Data
    public static class SignupRequest {
        private String name;
        private String email;
        private String password;
    }

    @Data
    public static class LoginRequest {
        private String email;
        private String password;
    }

    @Data
    @AllArgsConstructor
    public static class AuthResponse {
        private String token;
        private String role;
        private String email;
    }
}
