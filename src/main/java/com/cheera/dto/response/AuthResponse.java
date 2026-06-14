package com.cheera.dto.response;

import com.cheera.enums.City;
import com.cheera.enums.Role;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AuthResponse {
    private String token;
    private Long userId;
    private String username;
    private String email;
    private String fullName;
    private Role role;
    private City city;
    private String state;
}
