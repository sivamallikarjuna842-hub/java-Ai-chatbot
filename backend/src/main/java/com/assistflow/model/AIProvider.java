package com.assistflow.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "ai_providers")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AIProvider {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 50)
    private String name;

    @Column(nullable = false, length = 20)
    private String provider;

    @Column(nullable = false)
    private String apiKey;

    @Column(length = 100)
    private String model;

    @Column(nullable = false)
    private double temperature = 0.7;

    @Column(nullable = false)
    private int maxTokens = 2000;

    @Column(nullable = false)
    private boolean active = true;

    @Column(nullable = false)
    private boolean primaryProvider = false;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tenant_id", nullable = false)
    private Tenant tenant;

    @Column(columnDefinition = "TEXT")
    private String systemPrompt;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
