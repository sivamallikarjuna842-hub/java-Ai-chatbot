package com.assistflow.controller;

import com.assistflow.dto.AIProviderRequest;
import com.assistflow.model.AIProvider;
import com.assistflow.security.JwtTokenProvider;
import com.assistflow.service.AIProviderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/ai-providers")
@RequiredArgsConstructor
public class AIProviderController {

    private final AIProviderService aiProviderService;
    private final JwtTokenProvider jwtTokenProvider;

    @GetMapping
    public ResponseEntity<List<AIProvider>> list(@RequestHeader("Authorization") String auth) {
        Long tenantId = jwtTokenProvider.getTenantIdFromToken(auth.substring(7));
        return ResponseEntity.ok(aiProviderService.getProviders(tenantId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<AIProvider> get(@PathVariable Long id, @RequestHeader("Authorization") String auth) {
        Long tenantId = jwtTokenProvider.getTenantIdFromToken(auth.substring(7));
        return ResponseEntity.ok(aiProviderService.getProvider(id, tenantId));
    }

    @PostMapping
    public ResponseEntity<AIProvider> create(
            @Valid @RequestBody AIProviderRequest request,
            @RequestHeader("Authorization") String auth) {
        Long tenantId = jwtTokenProvider.getTenantIdFromToken(auth.substring(7));
        return ResponseEntity.ok(aiProviderService.createProvider(request, tenantId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<AIProvider> update(
            @PathVariable Long id,
            @Valid @RequestBody AIProviderRequest request,
            @RequestHeader("Authorization") String auth) {
        Long tenantId = jwtTokenProvider.getTenantIdFromToken(auth.substring(7));
        return ResponseEntity.ok(aiProviderService.updateProvider(id, request, tenantId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, @RequestHeader("Authorization") String auth) {
        Long tenantId = jwtTokenProvider.getTenantIdFromToken(auth.substring(7));
        aiProviderService.deleteProvider(id, tenantId);
        return ResponseEntity.noContent().build();
    }
}
