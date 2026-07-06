package com.assistflow.repository;

import com.assistflow.model.FAQ;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface FAQRepository extends JpaRepository<FAQ, Long> {
    Page<FAQ> findByTenantId(Long tenantId, Pageable pageable);
    List<FAQ> findByTenantIdAndCategory(Long tenantId, String category);

    @Query("SELECT f FROM FAQ f WHERE f.tenant.id = :tenantId AND " +
           "(f.question LIKE %:search% OR f.answer LIKE %:search%)")
    Page<FAQ> searchByTenantId(@Param("tenantId") Long tenantId, @Param("search") String search, Pageable pageable);

    @Query("SELECT DISTINCT f.category FROM FAQ f WHERE f.tenant.id = :tenantId")
    List<String> findCategoriesByTenantId(@Param("tenantId") Long tenantId);
}
