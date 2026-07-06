package com.assistflow.dto;

import com.assistflow.model.Ticket;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@Builder
public class TicketResponse {
    private Long id;
    private String ticketId;
    private String title;
    private String description;
    private String priority;
    private String category;
    private String status;
    private String resolution;
    private Long customerId;
    private String customerName;
    private String customerEmail;
    private Long assigneeId;
    private String assigneeName;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime resolvedAt;
    private LocalDateTime slaDeadline;
    private boolean escalated;
    private String source;

    public static TicketResponse fromEntity(Ticket ticket) {
        return TicketResponse.builder()
                .id(ticket.getId())
                .ticketId(ticket.getTicketId())
                .title(ticket.getTitle())
                .description(ticket.getDescription())
                .priority(ticket.getPriority().name())
                .category(ticket.getCategory().name())
                .status(ticket.getStatus().name())
                .resolution(ticket.getResolution())
                .customerId(ticket.getCustomer().getId())
                .customerName(ticket.getCustomer().getName())
                .customerEmail(ticket.getCustomer().getEmail())
                .assigneeId(ticket.getAssignee() != null ? ticket.getAssignee().getId() : null)
                .assigneeName(ticket.getAssignee() != null ? ticket.getAssignee().getName() : null)
                .createdAt(ticket.getCreatedAt())
                .updatedAt(ticket.getUpdatedAt())
                .resolvedAt(ticket.getResolvedAt())
                .slaDeadline(ticket.getSlaDeadline())
                .escalated(ticket.isEscalated())
                .source(ticket.getSource())
                .build();
    }
}
