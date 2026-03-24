package com.example.notesfriz.controller;

import com.example.notesfriz.dto.NoteDTOs.MessageResponse;
import com.example.notesfriz.dto.NoteDTOs.NoteRequest;
import com.example.notesfriz.dto.NoteDTOs.NoteResponse;
import com.example.notesfriz.service.NoteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/user")
@RequiredArgsConstructor
public class NoteController {

    private final NoteService noteService;

    @PostMapping("/notes")
    public ResponseEntity<NoteResponse> create(
            @RequestBody NoteRequest req,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(noteService.createNote(req, userDetails.getUsername()));
    }

    @GetMapping("/notes")
    public ResponseEntity<List<NoteResponse>> getMyNotes(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(noteService.getMyNotes(userDetails.getUsername()));
    }

    @DeleteMapping("/notes/{id}")
    public ResponseEntity<MessageResponse> delete(
            @PathVariable String id,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(noteService.deleteNote(id, userDetails.getUsername()));
    }
}
