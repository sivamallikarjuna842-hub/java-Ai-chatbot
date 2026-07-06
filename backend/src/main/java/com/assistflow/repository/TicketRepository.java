package com.assistflow.repository;

import com.assistflow.model.Ticket;
import com.assistflow.model.TicketPriority;
import com.assistflow.model.TicketStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface TicketRepository extends JpaRepository<Ticket, Long> {
    Optional<Ticket> findByTicketId(String ticketId);

    Page<Ticket> findByTenantId(Long tenantId, Pageable pageable);

    Page<Ticket> findByTenantIdAndStatus(Long tenantId, TicketStatus status, Pageable pageable);

    Page<Ticket> findByTenantIdAndAssigneeId(Long tenantId, Long assigneeId, Pageable pageable);

    Page<Ticket> findByTenantIdAndCustomerId(Long tenantId, Long customerId, Pageable pageable);

    List<Ticket> findByTenantIdAndStatusNot(Long tenantId, TicketStatus status);

    long countByTenantId(Long tenantId);
    long countByTenantIdAndStatus(Long tenantId, TicketStatus status);
    long countByTenantIdAndPriority(Long tenantId, TicketPriority priority);
    long countByTenantIdAndStatusAndCreatedAtAfter(Long tenantId, TicketStatus status, java.time.LocalDateTime after);

    @Query("SELECT COUNT(t) FROM Ticket t WHERE t.tenant.id = :tenantId AND t.createdAt >= :since")
    long countCreatedSince(@Param("tenantId") Long tenantId, @Param("since") java.time.LocalDateTime since);

    @Query("SELECT AVG(TIMESTAMPDIFF(MINUTE, t.createdAt, t.resolvedAt)) FROM Ticket t WHERE t.tenant.id = :tenantId AND t.resolvedAt IS NOT NULL")
    Double avgResolutionTimeMinutes(@Param("tenantId") Long tenantId);

    @Query("SELECT t FROM Ticket t WHERE t.tenant.id = :tenantId AND " +
           "(:search IS NULL OR t.title LIKE %:search% OR t.description LIKE %:search% OR t.ticketId LIKE %:search%)")
    Page<Ticket> searchByTenantId(@Param("tenantId") Long tenantId, @Param("search") String search, Pageable pageable);
}
