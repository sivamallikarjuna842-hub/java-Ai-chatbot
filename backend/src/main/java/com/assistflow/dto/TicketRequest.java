package com.assistflow.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class TicketRequest {
    @NotBlank
    private String title;
    @NotBlank
    private String description;
    private String priority;
    private String category;
    private Long assigneeId;
    private String source;
}
