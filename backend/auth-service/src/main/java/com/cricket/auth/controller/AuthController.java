package com.cricket.auth.controller;

import com.cricket.auth.dto.AuthResponse;
import com.cricket.auth.dto.LoginRequest;
import com.cricket.auth.dto.RegisterRequest;
import com.cricket.auth.entity.User;
import com.cricket.auth.repository.UserRepository;
import com.cricket.auth.security.JwtService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import com.cricket.auth.dto.ForgotPasswordRequest;
import com.cricket.auth.dto.ResetPasswordRequest;
import com.cricket.auth.entity.PasswordResetToken;
import com.cricket.auth.repository.PasswordResetTokenRepository;
import com.cricket.auth.service.EmailService;
import java.time.LocalDateTime;
import java.util.UUID;

import com.cricket.auth.service.MSG91Service;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final PasswordResetTokenRepository tokenRepository;
    private final EmailService emailService;
    private final MSG91Service msg91Service;
    
    public AuthController(UserRepository userRepository, PasswordEncoder passwordEncoder,
            JwtService jwtService, PasswordResetTokenRepository tokenRepository,
            EmailService emailService,MSG91Service msg91Service) {
    			this.userRepository = userRepository;
    			this.passwordEncoder = passwordEncoder;
    			this.jwtService = jwtService;
    			this.tokenRepository = tokenRepository;
    			this.emailService = emailService;
    			this.msg91Service = msg91Service;
}

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            return ResponseEntity.badRequest().body("Email already registered");
        }

        User user = new User(
                request.getEmail(),
                passwordEncoder.encode(request.getPassword()),
                request.getFullName()
        );
        userRepository.save(user);

        String token = jwtService.generateToken(user.getEmail());
        return ResponseEntity.ok(new AuthResponse(token, user.getEmail(), user.getFullName()));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElse(null);

        if (user == null || !passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            return ResponseEntity.status(401).body("Invalid email or password");
        }

        String token = jwtService.generateToken(user.getEmail());
        return ResponseEntity.ok(new AuthResponse(token, user.getEmail(), user.getFullName()));
    }
    
    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@Valid @RequestBody ForgotPasswordRequest request) {
        System.out.println("DEBUG: forgotPassword called with email = " + request.getEmail());

        var userOpt = userRepository.findByEmail(request.getEmail());
        System.out.println("DEBUG: user found = " + userOpt.isPresent());

        // Always return success, even if email doesn't exist — prevents email enumeration
        if (userOpt.isPresent()) {
            String token = UUID.randomUUID().toString();
            LocalDateTime expiry = LocalDateTime.now().plusMinutes(30);

            PasswordResetToken resetToken = new PasswordResetToken(token, request.getEmail(), expiry);
            tokenRepository.save(resetToken);
            System.out.println("DEBUG: token saved = " + token);

            try {
                emailService.sendPasswordResetEmail(request.getEmail(), token);
                System.out.println("DEBUG: email sent successfully");
            } catch (Exception e) {
                System.out.println("DEBUG: email sending FAILED — " + e.getMessage());
                e.printStackTrace();
            }
        }

        return ResponseEntity.ok("If that email exists, a reset link has been sent.");
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@Valid @RequestBody ResetPasswordRequest request) {
        var tokenOpt = tokenRepository.findByToken(request.getToken());

        if (tokenOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Invalid or expired reset link");
        }

        PasswordResetToken resetToken = tokenOpt.get();

        if (resetToken.isUsed() || resetToken.getExpiryDate().isBefore(LocalDateTime.now())) {
            return ResponseEntity.badRequest().body("This reset link has expired or already been used");
        }

        User user = userRepository.findByEmail(resetToken.getEmail()).orElse(null);
        if (user == null) {
            return ResponseEntity.badRequest().body("User not found");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);

        resetToken.setUsed(true);
        tokenRepository.save(resetToken);

        return ResponseEntity.ok("Password reset successful. You can now log in.");
    }
    
    
    @PostMapping("/verify-phone")
    public ResponseEntity<?> verifyPhone(@RequestBody Map<String, String> request) {
        String accessToken = request.get("accessToken");

        Map<String, Object> msg91Response = msg91Service.verifyAccessToken(accessToken);

        

        if (msg91Response == null || !"success".equals(msg91Response.get("type"))) {
            return ResponseEntity.badRequest().body("Phone verification failed");
        }

        String phone = (String) msg91Response.get("message");

        User user = userRepository.findByPhone(phone).orElseGet(() -> {
            User newUser = new User(null, null, "Hunter " + phone);
            newUser.setPhone(phone);
            newUser.setProvider("PHONE");
            return userRepository.save(newUser);
        });

        String token = jwtService.generateToken(user.getEmail() != null ? user.getEmail() : user.getPhone());
        return ResponseEntity.ok(new AuthResponse(token, user.getEmail(), user.getFullName()));
    }
}