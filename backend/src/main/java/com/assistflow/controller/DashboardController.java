package com.assistflow.controller;

import com.assistflow.dto.DashboardStats;
import com.assistflow.security.JwtTokenProvider;
import com.assistflow.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;
    private final JwtTokenProvider jwtTokenProvider;

    @GetMapping("/stats")
    public ResponseEntity<DashboardStats> getStats(@RequestHeader("Authorization") String auth) {
        Long tenantId = jwtTokenProvider.getTenantIdFromToken(auth.substring(7));
        return ResponseEntity.ok(dashboardService.getStats(tenantId));
    }
}
