package com.example.notesfriz.service;

import com.example.notesfriz.dto.NoteDTOs.MessageResponse;
import com.example.notesfriz.dto.NoteDTOs.NoteRequest;
import com.example.notesfriz.dto.NoteDTOs.NoteResponse;
import com.example.notesfriz.entity.Note;
import com.example.notesfriz.repository.NoteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NoteService {

    private final NoteRepository noteRepository;

    public NoteResponse createNote(NoteRequest request, String email) {
        Note note = Note.builder()
                .title(request.getTitle())
                .content(request.getContent())
                .createdBy(email)
                .createdAt(LocalDateTime.now())
                .build();
        return toDTO(noteRepository.save(note));
    }

    public List<NoteResponse> getMyNotes(String email) {
        return noteRepository.findByCreatedBy(email)
                .stream().map(this::toDTO).collect(Collectors.toList());
    }

    public MessageResponse deleteNote(String id, String email) {
        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Note not found"));
        if (!note.getCreatedBy().equals(email))
            throw new RuntimeException("Not authorized to delete this note");
        noteRepository.delete(note);
        return new MessageResponse("Note deleted successfully");
    }

    public List<NoteResponse> getAllNotes() {
        return noteRepository.findAll()
                .stream().map(this::toDTO).collect(Collectors.toList());
    }

    private NoteResponse toDTO(Note note) {
        return new NoteResponse(note.getId(), note.getTitle(),
                note.getContent(), note.getCreatedBy(), note.getCreatedAt());
    }
}
