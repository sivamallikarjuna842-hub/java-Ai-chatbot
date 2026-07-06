package com.assistflow.controller;

import com.assistflow.dto.FAQRequest;
import com.assistflow.model.FAQ;
import com.assistflow.security.JwtTokenProvider;
import com.assistflow.service.FAQService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/faqs")
@RequiredArgsConstructor
public class FAQController {

    private final FAQService faqService;
    private final JwtTokenProvider jwtTokenProvider;

    @GetMapping
    public ResponseEntity<Page<FAQ>> list(
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestHeader("Authorization") String auth) {
        Long tenantId = jwtTokenProvider.getTenantIdFromToken(auth.substring(7));
        return ResponseEntity.ok(faqService.getFAQs(tenantId, search, page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<FAQ> get(@PathVariable Long id) {
        return ResponseEntity.ok(faqService.getFAQ(id));
    }

    @PostMapping
    public ResponseEntity<FAQ> create(
            @Valid @RequestBody FAQRequest request,
            @RequestHeader("Authorization") String auth) {
        Long tenantId = jwtTokenProvider.getTenantIdFromToken(auth.substring(7));
        return ResponseEntity.ok(faqService.createFAQ(request, tenantId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<FAQ> update(@PathVariable Long id, @Valid @RequestBody FAQRequest request) {
        return ResponseEntity.ok(faqService.updateFAQ(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        faqService.deleteFAQ(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/view")
    public ResponseEntity<Void> recordView(@PathVariable Long id) {
        faqService.recordView(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/helpful")
    public ResponseEntity<Void> recordHelpful(@PathVariable Long id) {
        faqService.recordHelpful(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/categories")
    public ResponseEntity<List<String>> categories(@RequestHeader("Authorization") String auth) {
        Long tenantId = jwtTokenProvider.getTenantIdFromToken(auth.substring(7));
        return ResponseEntity.ok(faqService.getCategories(tenantId));
    }
}
