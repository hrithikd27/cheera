package com.cheera.dto.response;

import com.cheera.enums.City;
import com.cheera.enums.Role;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
public class UserResponse {
    private Long id;
    private String username;
    private String email;
    private String fullName;
    private String phone;
    private City city;
    private String state;
    private Role role;
    private boolean active;
    private LocalDateTime createdAt;
    private BigDecimal walletBalance;
}
