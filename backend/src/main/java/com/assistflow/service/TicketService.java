package com.assistflow.service;

import com.assistflow.dto.TicketRequest;
import com.assistflow.dto.TicketResponse;
import com.assistflow.exception.ResourceNotFoundException;
import com.assistflow.model.*;
import com.assistflow.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TicketService {

    private final TicketRepository ticketRepository;
    private final TicketCommentRepository commentRepository;
    private final TicketTimelineRepository timelineRepository;
    private final UserRepository userRepository;
    private final TenantRepository tenantRepository;

    private long ticketCounter = 0;

    @Transactional
    public TicketResponse createTicket(TicketRequest request, Long tenantId, Long customerId) {
        Tenant tenant = tenantRepository.findById(tenantId)
                .orElseThrow(() -> new ResourceNotFoundException("Tenant not found"));
        User customer = userRepository.findById(customerId)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found"));

        Ticket ticket = Ticket.builder()
                .ticketId(generateTicketId())
                .title(request.getTitle())
                .description(request.getDescription())
                .priority(TicketPriority.valueOf(request.getPriority() != null ? request.getPriority().toUpperCase() : "MEDIUM"))
                .category(TicketCategory.valueOf(request.getCategory() != null ? request.getCategory().toUpperCase() : "GENERAL"))
                .status(TicketStatus.OPEN)
                .tenant(tenant)
                .customer(customer)
                .source(request.getSource() != null ? request.getSource() : "web")
                .slaDeadline(LocalDateTime.now().plusHours(24))
                .build();

        if (request.getAssigneeId() != null) {
            User assignee = userRepository.findById(request.getAssigneeId())
                    .orElseThrow(() -> new ResourceNotFoundException("Assignee not found"));
            ticket.setAssignee(assignee);
        }

        ticket = ticketRepository.save(ticket);

        addTimelineEntry(ticket, customer, "created", "Ticket created");

        return TicketResponse.fromEntity(ticket);
    }

    public TicketResponse getTicket(String ticketId) {
        Ticket ticket = ticketRepository.findByTicketId(ticketId)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket not found: " + ticketId));
        return TicketResponse.fromEntity(ticket);
    }

    public Page<TicketResponse> getTickets(Long tenantId, String status, String search, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<Ticket> tickets;

        if (search != null && !search.isEmpty()) {
            tickets = ticketRepository.searchByTenantId(tenantId, search, pageable);
        } else if (status != null && !status.isEmpty()) {
            tickets = ticketRepository.findByTenantIdAndStatus(tenantId, TicketStatus.valueOf(status.toUpperCase()), pageable);
        } else {
            tickets = ticketRepository.findByTenantId(tenantId, pageable);
        }

        return tickets.map(TicketResponse::fromEntity);
    }

    public List<TicketResponse> getTicketsByAssignee(Long tenantId, Long assigneeId) {
        Pageable pageable = PageRequest.of(0, 50, Sort.by(Sort.Direction.DESC, "createdAt"));
        return ticketRepository.findByTenantIdAndAssigneeId(tenantId, assigneeId, pageable)
                .map(TicketResponse::fromEntity).getContent();
    }

    public List<TicketResponse> getTicketsByCustomer(Long tenantId, Long customerId) {
        Pageable pageable = PageRequest.of(0, 50, Sort.by(Sort.Direction.DESC, "createdAt"));
        return ticketRepository.findByTenantIdAndCustomerId(tenantId, customerId, pageable)
                .map(TicketResponse::fromEntity).getContent();
    }

    @Transactional
    public TicketResponse updateTicketStatus(String ticketId, String status, Long userId) {
        Ticket ticket = ticketRepository.findByTicketId(ticketId)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket not found"));
        User actor = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        TicketStatus newStatus = TicketStatus.valueOf(status.toUpperCase());
        TicketStatus oldStatus = ticket.getStatus();
        ticket.setStatus(newStatus);

        if (newStatus == TicketStatus.RESOLVED) {
            ticket.setResolvedAt(LocalDateTime.now());
        }

        ticket = ticketRepository.save(ticket);
        addTimelineEntry(ticket, actor, "status_changed",
                "Status changed from " + oldStatus + " to " + newStatus);

        return TicketResponse.fromEntity(ticket);
    }

    @Transactional
    public TicketResponse assignTicket(String ticketId, Long assigneeId, Long actorId) {
        Ticket ticket = ticketRepository.findByTicketId(ticketId)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket not found"));
        User assignee = userRepository.findById(assigneeId)
                .orElseThrow(() -> new ResourceNotFoundException("Assignee not found"));
        User actor = userRepository.findById(actorId)
                .orElseThrow(() -> new ResourceNotFoundException("Actor not found"));

        ticket.setAssignee(assignee);
        if (ticket.getStatus() == TicketStatus.OPEN) {
            ticket.setStatus(TicketStatus.IN_PROGRESS);
        }

        ticket = ticketRepository.save(ticket);
        addTimelineEntry(ticket, actor, "assigned", "Assigned to " + assignee.getName());

        return TicketResponse.fromEntity(ticket);
    }

    @Transactional
    public TicketResponse escalateTicket(String ticketId, String reason, Long userId) {
        Ticket ticket = ticketRepository.findByTicketId(ticketId)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket not found"));
        User actor = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        ticket.setEscalated(true);
        ticket.setEscalatedAt(LocalDateTime.now());
        ticket.setEscalationReason(reason);
        ticket.setStatus(TicketStatus.ESCALATED);

        ticket = ticketRepository.save(ticket);
        addTimelineEntry(ticket, actor, "escalated", "Escalated: " + reason);

        return TicketResponse.fromEntity(ticket);
    }

    @Transactional
    public TicketResponse resolveTicket(String ticketId, String resolution, Long userId) {
        Ticket ticket = ticketRepository.findByTicketId(ticketId)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket not found"));
        User actor = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        ticket.setStatus(TicketStatus.RESOLVED);
        ticket.setResolution(resolution);
        ticket.setResolvedAt(LocalDateTime.now());

        ticket = ticketRepository.save(ticket);
        addTimelineEntry(ticket, actor, "resolved", "Resolved: " + resolution);

        return TicketResponse.fromEntity(ticket);
    }

    private void addTimelineEntry(Ticket ticket, User actor, String action, String details) {
        TicketTimeline timeline = TicketTimeline.builder()
                .ticket(ticket)
                .actor(actor)
                .action(action)
                .details(details)
                .build();
        timelineRepository.save(timeline);
    }

    private synchronized String generateTicketId() {
        ticketCounter++;
        return "TKT-" + String.format("%05d", ticketCounter);
    }
}
