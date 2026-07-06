package com.assistflow.service;

import com.assistflow.dto.FAQRequest;
import com.assistflow.exception.ResourceNotFoundException;
import com.assistflow.model.FAQ;
import com.assistflow.model.Tenant;
import com.assistflow.repository.FAQRepository;
import com.assistflow.repository.TenantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FAQService {

    private final FAQRepository faqRepository;
    private final TenantRepository tenantRepository;

    public Page<FAQ> getFAQs(Long tenantId, String search, int page, int size) {
        var pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        if (search != null && !search.isEmpty()) {
            return faqRepository.searchByTenantId(tenantId, search, pageable);
        }
        return faqRepository.findByTenantId(tenantId, pageable);
    }

    public FAQ getFAQ(Long id) {
        return faqRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("FAQ not found"));
    }

    @Transactional
    public FAQ createFAQ(FAQRequest request, Long tenantId) {
        Tenant tenant = tenantRepository.findById(tenantId)
                .orElseThrow(() -> new ResourceNotFoundException("Tenant not found"));

        FAQ faq = FAQ.builder()
                .question(request.getQuestion())
                .answer(request.getAnswer())
                .category(request.getCategory())
                .language(request.getLanguage() != null ? request.getLanguage() : "en")
                .tags(request.getTags())
                .tenant(tenant)
                .build();

        return faqRepository.save(faq);
    }

    @Transactional
    public FAQ updateFAQ(Long id, FAQRequest request) {
        FAQ faq = getFAQ(id);
        faq.setQuestion(request.getQuestion());
        faq.setAnswer(request.getAnswer());
        faq.setCategory(request.getCategory());
        if (request.getLanguage() != null) faq.setLanguage(request.getLanguage());
        if (request.getTags() != null) faq.setTags(request.getTags());
        return faqRepository.save(faq);
    }

    @Transactional
    public void deleteFAQ(Long id) {
        faqRepository.deleteById(id);
    }

    @Transactional
    public void recordView(Long id) {
        faqRepository.findById(id).ifPresent(faq -> {
            faq.setViewCount(faq.getViewCount() + 1);
            faqRepository.save(faq);
        });
    }

    @Transactional
    public void recordHelpful(Long id) {
        faqRepository.findById(id).ifPresent(faq -> {
            faq.setHelpfulCount(faq.getHelpfulCount() + 1);
            faqRepository.save(faq);
        });
    }

    public List<String> getCategories(Long tenantId) {
        return faqRepository.findCategoriesByTenantId(tenantId);
    }
}
