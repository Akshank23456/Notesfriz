package com.example.notesfriz.config;

import com.example.notesfriz.entity.User;
import com.example.notesfriz.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.existsByEmail("admin@notesfriz.com")) return;
        userRepository.save(User.builder()
                .email("admin@notesfriz.com")
                .name("Admin")
                .password(passwordEncoder.encode("admin123"))
                .role("ADMIN")
                .build());
        System.out.println("✅ Admin created: admin@notesfriz.com / admin123");
    }
}
