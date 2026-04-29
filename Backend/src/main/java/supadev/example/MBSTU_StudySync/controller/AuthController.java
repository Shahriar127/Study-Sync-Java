package supadev.example.MBSTU_StudySync.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import supadev.example.MBSTU_StudySync.dto.AuthResponse;
import supadev.example.MBSTU_StudySync.dto.ForgotPasswordRequest;
import supadev.example.MBSTU_StudySync.dto.LoginRequest;
import supadev.example.MBSTU_StudySync.dto.SignupRequest;
import supadev.example.MBSTU_StudySync.service.AuthService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/signup")
    public ResponseEntity<AuthResponse> signup(@RequestBody SignupRequest request) {
        AuthResponse response = authService.signup(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/verify")
    public ResponseEntity<AuthResponse> verifyToken(@RequestHeader("Authorization") String authHeader) {
        String token = null;
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            token = authHeader.substring(7);
        }
        
        AuthResponse response = authService.verifyToken(token);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/forgot")
    public ResponseEntity<AuthResponse> forgotPassword(@RequestBody ForgotPasswordRequest request) {
        AuthResponse response = authService.forgotPassword(request);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/check")
    public ResponseEntity<AuthResponse> checkEmail(@RequestHeader(value = "email", required = false) String email,
                                                   @RequestParam(value = "email", required = false) String emailParam) {
        String e = email != null ? email : emailParam;
        AuthResponse response = authService.checkEmail(e);
        return ResponseEntity.ok(response);
    }
}
