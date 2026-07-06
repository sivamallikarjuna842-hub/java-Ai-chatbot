package com.assistflow.repository;

import com.assistflow.model.AIProvider;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface AIProviderRepository extends JpaRepository<AIProvider, Long> {
    List<AIProvider> findByTenantId(Long tenantId);
    Optional<AIProvider> findByTenantIdAndPrimaryProviderTrue(Long tenantId);
    Optional<AIProvider> findByTenantIdAndProvider(Long tenantId, String provider);
}
