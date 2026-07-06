package com.assistflowai.config;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

import java.util.Map;

@Component
@ConfigurationProperties(prefix = "app")
@Data
public class AppProperties {

    private final Jwt jwt = new Jwt();
    private final File file = new File();
    private final Ai ai = new Ai();
    private final Tenant tenant = new Tenant();
    private final Notification notification = new Notification();
    private final Sla sla = new Sla();

    @Data
    public static class Jwt {
        private String secret;
        private long expirationMs;
        private long refreshExpirationMs;
    }

    @Data
    public static class File {
        private String uploadDir;
        private String allowedTypes;
        private long maxFileSize;
    }

    @Data
    public static class Ai {
        private final Openai openai = new Openai();
        private final Claude claude = new Claude();
        private final Groq groq = new Groq();
        private final Sentiment sentiment = new Sentiment();
        private final Summary summary = new Summary();
        private final Recommendations recommendations = new Recommendations();

        @Data
        public static class Openai {
            private String apiKey;
            private String model;
            private double temperature;
            private int maxTokens;
            private int timeout;
        }

        @Data
        public static class Claude {
            private String apiKey;
            private String model;
            private double temperature;
            private int maxTokens;
            private int timeout;
        }

        @Data
        public static class Groq {
            private String apiKey;
            private String model;
            private double temperature;
            private int maxTokens;
            private int timeout;
        }

        @Data
        public static class Sentiment {
            private boolean enabled;
            private String provider;
        }

        @Data
        public static class Summary {
            private boolean enabled;
            private String provider;
        }

        @Data
        public static class Recommendations {
            private boolean enabled;
            private String provider;
        }
    }

    @Data
    public static class Tenant {
        private String defaultPlan;
        private int maxUsersPerTenant;
        private int maxTicketsPerTenant;
    }

    @Data
    public static class Notification {
        private final Email email = new Email();
        private final Push push = new Push();

        @Data
        public static class Email {
            private boolean enabled;
            private String fromAddress;
        }

        @Data
        public static class Push {
            private boolean enabled;
        }
    }

    @Data
    public static class Sla {
        private int highPriorityHours;
        private int mediumPriorityHours;
        private int lowPriorityHours;
        private int criticalPriorityHours;
    }
}
