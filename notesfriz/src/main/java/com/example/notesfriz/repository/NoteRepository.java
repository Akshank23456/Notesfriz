package com.example.notesfriz.repository;

import com.example.notesfriz.entity.Note;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface NoteRepository extends MongoRepository<Note, String> {
    List<Note> findByCreatedBy(String email);
}
