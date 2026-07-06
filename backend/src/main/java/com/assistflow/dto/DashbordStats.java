package com.assistflow.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import java.util.Map;

@Data
@AllArgsConstructor
@Builder
public class DashboardStats {
    private long totalTickets;
    private long openTickets;
    private long inProgressTickets;
    private long resolvedTickets;
    private long closedTickets;
    private long escalatedTickets;
    private double resolutionRate;
    private double avgResolutionTimeHours;
    private double slaCompliance;
    private long totalCustomers;
    private long totalAgents;
    private long totalFaqs;
    private Map<String, Long> ticketsByPriority;
    private Map<String, Long> ticketsByCategory;
    private Map<String, Long> sentimentDistribution;
    private Map<String, Long> ticketsTrend;
}
