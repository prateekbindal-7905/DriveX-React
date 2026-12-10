package com.drivex.server.service;

import com.drivex.server.dto.UserRequest;
import com.drivex.server.dto.ProfileUpdateRequest;
import com.drivex.server.entity.User;
import com.drivex.server.repository.UserRepository;
import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.Locale;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @Value("${drivex.admin.username:admin}")
    private String adminUsername;

    @Value("${drivex.admin.email:admin@drivex.com}")
    private String adminEmail;

    @Value("${drivex.admin.password:drivex123}")
    private String adminPassword;

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User register(UserRequest request) {
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "An account with this email already exists.");
        }
        String username = normalizeUsername(request.getUsername());
        ensureUsernameAvailable(username);
        validateDob(request.getDob());

        User user = new User();
        user.setFullName(request.getFullName().trim());
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhoneNumber(request.getPhoneNumber().trim());
        user.setUsername(username);
        user.setCity(request.getCity());
        user.setGender(normalizeGender(request.getGender()));
        user.setDob(request.getDob().trim());
        return userRepository.save(user);
    }

    public User getProfile(Long userId) {
        return userRepository.findById(userId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User profile not found."));
    }

    public long getRegisteredUserCount() {
        return userRepository.count();
    }

    public User updateProfile(Long userId, ProfileUpdateRequest request) {
        User user = getProfile(userId);
        String username = normalizeUsername(request.getUsername());
        if (!username.equalsIgnoreCase(user.getUsername())) {
            ensureUsernameAvailable(username);
        }
        validateDob(request.getDob());

        user.setFullName(request.getFullName().trim());
        user.setUsername(username);
        user.setPhoneNumber(request.getPhoneNumber().trim());
        user.setDob(request.getDob().trim());
        user.setGender(normalizeGender(request.getGender()));
        return userRepository.save(user);
    }

    public User login(String email, String password) {
        User user = userRepository.findByEmailIgnoreCase(email.trim())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password."));
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password.");
        }
        return user;
    }

    public boolean adminLogin(String identifier, String password) {
        String cleanIdentifier = identifier.trim();
        boolean recognizedAdmin = cleanIdentifier.equalsIgnoreCase(adminUsername)
            || cleanIdentifier.equalsIgnoreCase(adminEmail);
        return recognizedAdmin && password.equals(adminPassword);
    }

    private void ensureUsernameAvailable(String username) {
        if (userRepository.existsByUsernameIgnoreCase(username)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "This username is already taken.");
        }
    }

    private String normalizeUsername(String username) {
        return username.trim().toLowerCase(Locale.ROOT);
    }

    private String normalizeGender(String gender) {
        String normalized = gender.trim().toLowerCase(Locale.ROOT);
        return Character.toUpperCase(normalized.charAt(0)) + normalized.substring(1);
    }

    private void validateDob(String dob) {
        try {
            if (!LocalDate.parse(dob.trim()).isBefore(LocalDate.now())) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Date of birth must be in the past.");
            }
        } catch (DateTimeParseException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Enter a valid date of birth.");
        }
    }
}
