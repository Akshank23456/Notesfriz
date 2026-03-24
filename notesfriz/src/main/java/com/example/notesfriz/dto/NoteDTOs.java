package com.example.notesfriz.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import java.time.LocalDateTime;

public class NoteDTOs {

    @Data
    public static class NoteRequest {
        private String title;
        private String content;
    }

    @Data
    @AllArgsConstructor
    public static class NoteResponse {
        private String id;
        private String title;
        private String content;
        private String createdBy;
        private LocalDateTime createdAt;
    }

    @Data
    @AllArgsConstructor
    public static class MessageResponse {
        private String message;
    }
}
