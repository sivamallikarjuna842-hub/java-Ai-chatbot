package com.assistflow.repository;

import com.assistflow.model.Conversation;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ConversationRepository extends JpaRepository<Conversation, Long> {
    Page<Conversation> findByTenantId(Long tenantId, Pageable pageable);
    List<Conversation> findByTenantIdAndActiveTrue(Long tenantId);
}
