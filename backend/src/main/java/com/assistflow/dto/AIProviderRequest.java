package com.assistflow.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AIProviderRequest {
    @NotBlank
    private String name;
    @NotBlank
    private String provider;
    @NotBlank
    private String apiKey;
    private String model;
    private Double temperature;
    private Integer maxTokens;
    private boolean primaryProvider;
    private String systemPrompt;
}
