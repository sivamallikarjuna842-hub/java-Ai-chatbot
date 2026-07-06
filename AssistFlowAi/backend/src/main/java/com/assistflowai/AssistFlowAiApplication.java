package com.assistflowai;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
@EnableConfigurationProperties
public class AssistFlowAiApplication {

    public static void main(String[] args) {
        SpringApplication.run(AssistFlowAiApplication.class, args);
    }
}
