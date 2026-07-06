package com.assistflow.controller;

import com.assistflow.dto.TicketRequest;
import com.assistflow.dto.TicketResponse;
import com.assistflow.security.JwtTokenProvider;
import com.assistflow.service.TicketService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
public class TicketController {

    private final TicketService ticketService;
    private final JwtTokenProvider jwtTokenProvider;

    @PostMapping
    public ResponseEntity<TicketResponse> create(
            @Valid @RequestBody TicketRequest request,
            @RequestHeader("Authorization") String auth) {
        Long userId = jwtTokenProvider.getUserIdFromToken(auth.substring(7));
        Long tenantId = jwtTokenProvider.getTenantIdFromToken(auth.substring(7));
        return ResponseEntity.ok(ticketService.createTicket(request, tenantId, userId));
    }

    @GetMapping
    public ResponseEntity<Page<TicketResponse>> list(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestHeader("Authorization") String auth) {
        Long tenantId = jwtTokenProvider.getTenantIdFromToken(auth.substring(7));
        return ResponseEntity.ok(ticketService.getTickets(tenantId, status, search, page, size));
    }

    @GetMapping("/{ticketId}")
    public ResponseEntity<TicketResponse> get(@PathVariable String ticketId) {
        return ResponseEntity.ok(ticketService.getTicket(ticketId));
    }

    @GetMapping("/my")
    public ResponseEntity<List<TicketResponse>> getMyTickets(@RequestHeader("Authorization") String auth) {
        Long userId = jwtTokenProvider.getUserIdFromToken(auth.substring(7));
        Long tenantId = jwtTokenProvider.getTenantIdFromToken(auth.substring(7));
        return ResponseEntity.ok(ticketService.getTicketsByCustomer(tenantId, userId));
    }

    @PatchMapping("/{ticketId}/status")
    public ResponseEntity<TicketResponse> updateStatus(
            @PathVariable String ticketId,
            @RequestParam String status,
            @RequestHeader("Authorization") String auth) {
        Long userId = jwtTokenProvider.getUserIdFromToken(auth.substring(7));
        return ResponseEntity.ok(ticketService.updateTicketStatus(ticketId, status, userId));
    }

    @PatchMapping("/{ticketId}/assign")
    public ResponseEntity<TicketResponse> assign(
            @PathVariable String ticketId,
            @RequestParam Long assigneeId,
            @RequestHeader("Authorization") String auth) {
        Long userId = jwtTokenProvider.getUserIdFromToken(auth.substring(7));
        return ResponseEntity.ok(ticketService.assignTicket(ticketId, assigneeId, userId));
    }

    @PatchMapping("/{ticketId}/escalate")
    public ResponseEntity<TicketResponse> escalate(
            @PathVariable String ticketId,
            @RequestParam String reason,
            @RequestHeader("Authorization") String auth) {
        Long userId = jwtTokenProvider.getUserIdFromToken(auth.substring(7));
        return ResponseEntity.ok(ticketService.escalateTicket(ticketId, reason, userId));
    }

    @PatchMapping("/{ticketId}/resolve")
    public ResponseEntity<TicketResponse> resolve(
            @PathVariable String ticketId,
            @RequestParam String resolution,
            @RequestHeader("Authorization") String auth) {
        Long userId = jwtTokenProvider.getUserIdFromToken(auth.substring(7));
        return ResponseEntity.ok(ticketService.resolveTicket(ticketId, resolution, userId));
    }
}
