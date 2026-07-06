package com.assistflow.repository;

import com.assistflow.model.TicketTimeline;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TicketTimelineRepository extends JpaRepository<TicketTimeline, Long> {
    List<TicketTimeline> findByTicketIdOrderByCreatedAtAsc(Long ticketId);
}
