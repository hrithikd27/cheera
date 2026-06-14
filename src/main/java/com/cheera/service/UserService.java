package com.cheera.service;

import com.cheera.dto.response.UserResponse;
import com.cheera.entity.User;
import com.cheera.exception.AppException;
import com.cheera.repository.UserRepository;
import com.cheera.repository.WalletRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final WalletRepository walletRepository;

    public User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new AppException("User not found", HttpStatus.NOT_FOUND));
    }

    public UserResponse getUserResponse(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new AppException("User not found", HttpStatus.NOT_FOUND));
        return toResponse(user);
    }

    public UserResponse getMyProfile() {
        User user = getCurrentUser();
        return toResponse(user);
    }

    public List<UserResponse> searchUsers(String query) {
        return userRepository.findAll().stream()
                .filter(u -> u.getUsername().toLowerCase().contains(query.toLowerCase())
                        || u.getFullName().toLowerCase().contains(query.toLowerCase()))
                .map(this::toResponse)
                .toList();
    }

    private UserResponse toResponse(User user) {
        var walletOpt = walletRepository.findByUser(user);
        return UserResponse.builder()
                .id(user.getId())
                .username(user.getUsername())
                .email(user.getEmail())
                .fullName(user.getFullName())
                .phone(user.getPhone())
                .city(user.getCity())
                .state(user.getState())
                .role(user.getRole())
                .active(user.isActive())
                .createdAt(user.getCreatedAt())
                .walletBalance(walletOpt.map(w -> w.getBalance()).orElse(null))
                .build();
    }
}
