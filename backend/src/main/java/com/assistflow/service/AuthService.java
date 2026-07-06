package com.assistflow.service;

import com.assistflow.dto.*;
import com.assistflow.exception.ResourceNotFoundException;
import com.assistflow.model.*;
import com.assistflow.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final TenantRepository tenantRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final com.assistflow.security.JwtTokenProvider jwtTokenProvider;

    @Transactional
    public JwtResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email already registered");
        }

        Tenant tenant = Tenant.builder()
                .tenantId(request.getTenantId() != null ? request.getTenantId() :
                        request.getCompanyName().toLowerCase().replaceAll("\\s+", "-"))
                .name(request.getCompanyName())
                .active(true)
                .plan("trial")
                .build();
        tenant = tenantRepository.save(tenant);

        Role customerRole = roleRepository.findByName(RoleType.CUSTOMER)
                .orElseThrow(() -> new RuntimeException("Default role not found"));
        Role adminRole = roleRepository.findByName(RoleType.ADMIN)
                .orElseThrow(() -> new RuntimeException("Admin role not found"));

        Set<Role> roles = new HashSet<>();
        roles.add(customerRole);
        roles.add(adminRole);

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .tenant(tenant)
                .active(true)
                .roles(roles)
                .build();
        user = userRepository.save(user);

        String accessToken = jwtTokenProvider.generateAccessToken(user.getId(), user.getEmail(), tenant.getId());
        String refreshToken = jwtTokenProvider.generateRefreshToken(user.getId());

        return buildJwtResponse(user, tenant, accessToken, refreshToken);
    }

    public JwtResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Tenant tenant = user.getTenant();

        String accessToken = jwtTokenProvider.generateAccessToken(user.getId(), user.getEmail(), tenant.getId());
        String refreshToken = jwtTokenProvider.generateRefreshToken(user.getId());

        return buildJwtResponse(user, tenant, accessToken, refreshToken);
    }

    public JwtResponse refreshToken(String refreshToken) {
        if (!jwtTokenProvider.validateToken(refreshToken)) {
            throw new IllegalArgumentException("Invalid refresh token");
        }

        Long userId = jwtTokenProvider.getUserIdFromToken(refreshToken);
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Tenant tenant = user.getTenant();
        String accessToken = jwtTokenProvider.generateAccessToken(user.getId(), user.getEmail(), tenant.getId());
        String newRefreshToken = jwtTokenProvider.generateRefreshToken(user.getId());

        return buildJwtResponse(user, tenant, accessToken, newRefreshToken);
    }

    private JwtResponse buildJwtResponse(User user, Tenant tenant, String accessToken, String refreshToken) {
        Set<String> roles = user.getRoles().stream()
                .map(role -> role.getName().name())
                .collect(Collectors.toSet());

        return JwtResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .tokenType("Bearer")
                .userId(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .tenantId(tenant.getId())
                .tenantName(tenant.getName())
                .roles(roles)
                .build();
    }
}
