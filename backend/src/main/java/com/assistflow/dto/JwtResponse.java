package com.assistflow.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.util.Set;

@Data
@AllArgsConstructor
@Builder
public class JwtResponse {
    private String accessToken;
    private String refreshToken;
    private String tokenType = "Bearer";
    private Long userId;
    private String name;
    private String email;
    private Long tenantId;
    private String tenantName;
    private Set<String> roles;

    public JwtResponse(String accessToken, String refreshToken, Long userId, String name,
                       String email, Long tenantId, String tenantName, Set<String> roles) {
        this.accessToken = accessToken;
        this.refreshToken = refreshToken;
        this.tokenType = "Bearer";
        this.userId = userId;
        this.name = name;
        this.email = email;
        this.tenantId = tenantId;
        this.tenantName = tenantName;
        this.roles = roles;
    }
}
