package com.assistflow.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import java.util.Set;

@Data
public class FAQRequest {
    @NotBlank
    private String question;
    @NotBlank
    private String answer;
    @NotBlank
    private String category;
    private String language;
    private Set<String> tags;
}
