package com.assistflow.service;

import com.assistflow.dto.AIProviderRequest;
import com.assistflow.exception.ResourceNotFoundException;
import com.assistflow.model.AIProvider;
import com.assistflow.model.Tenant;
import com.assistflow.repository.AIProviderRepository;
import com.assistflow.repository.TenantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AIProviderService {

    private final AIProviderRepository aiProviderRepository;
    private final TenantRepository tenantRepository;

    public List<AIProvider> getProviders(Long tenantId) {
        return aiProviderRepository.findByTenantId(tenantId);
    }

    public AIProvider getProvider(Long id, Long tenantId) {
        return aiProviderRepository.findById(id)
                .filter(p -> p.getTenant().getId().equals(tenantId))
                .orElseThrow(() -> new ResourceNotFoundException("AI Provider not found"));
    }

    @Transactional
    public AIProvider createProvider(AIProviderRequest request, Long tenantId) {
        Tenant tenant = tenantRepository.findById(tenantId)
                .orElseThrow(() -> new ResourceNotFoundException("Tenant not found"));

        if (request.isPrimaryProvider()) {
            aiProviderRepository.findByTenantIdAndPrimaryProviderTrue(tenantId)
                    .ifPresent(existing -> {
                        existing.setPrimaryProvider(false);
                        aiProviderRepository.save(existing);
                    });
        }

        AIProvider provider = AIProvider.builder()
                .name(request.getName())
                .provider(request.getProvider())
                .apiKey(request.getApiKey())
                .model(request.getModel() != null ? request.getModel() : getDefaultModel(request.getProvider()))
                .temperature(request.getTemperature() != null ? request.getTemperature() : 0.7)
                .maxTokens(request.getMaxTokens() != null ? request.getMaxTokens() : 2000)
                .active(true)
                .primaryProvider(request.isPrimaryProvider())
                .tenant(tenant)
                .systemPrompt(request.getSystemPrompt())
                .build();

        return aiProviderRepository.save(provider);
    }

    @Transactional
    public AIProvider updateProvider(Long id, AIProviderRequest request, Long tenantId) {
        AIProvider provider = getProvider(id, tenantId);

        if (request.isPrimaryProvider() && !provider.isPrimaryProvider()) {
            aiProviderRepository.findByTenantIdAndPrimaryProviderTrue(tenantId)
                    .ifPresent(existing -> {
                        existing.setPrimaryProvider(false);
                        aiProviderRepository.save(existing);
                    });
        }

        provider.setName(request.getName());
        provider.setProvider(request.getProvider());
        provider.setApiKey(request.getApiKey());
        provider.setModel(request.getModel() != null ? request.getModel() : provider.getModel());
        provider.setTemperature(request.getTemperature() != null ? request.getTemperature() : provider.getTemperature());
        provider.setMaxTokens(request.getMaxTokens() != null ? request.getMaxTokens() : provider.getMaxTokens());
        provider.setPrimaryProvider(request.isPrimaryProvider());
        if (request.getSystemPrompt() != null) provider.setSystemPrompt(request.getSystemPrompt());

        return aiProviderRepository.save(provider);
    }

    @Transactional
    public void deleteProvider(Long id, Long tenantId) {
        AIProvider provider = getProvider(id, tenantId);
        aiProviderRepository.delete(provider);
    }

    public AIProvider getPrimaryProvider(Long tenantId) {
        return aiProviderRepository.findByTenantIdAndPrimaryProviderTrue(tenantId)
                .orElse(null);
    }

    private String getDefaultModel(String provider) {
        return switch (provider.toLowerCase()) {
            case "openai" -> "gpt-4";
            case "claude" -> "claude-3-opus-20240229";
            case "groq" -> "llama3-70b-8192";
            default -> "gpt-4";
        };
    }
}
