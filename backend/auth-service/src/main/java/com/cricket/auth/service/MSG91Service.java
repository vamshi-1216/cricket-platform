package com.cricket.auth.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
public class MSG91Service {

    private static final Logger logger = LoggerFactory.getLogger(MSG91Service.class);

    @Value("${msg91.authkey}")
    private String authKey;

    private final RestTemplate restTemplate = new RestTemplate();

    public Map<String, Object> verifyAccessToken(String accessToken) {
        String url = "https://control.msg91.com/api/v5/widget/verifyAccessToken";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("Accept", "application/json");

        Map<String, String> body = Map.of(
            "authkey", authKey,
            "access-token", accessToken
        );

        HttpEntity<Map<String, String>> request = new HttpEntity<>(body, headers);

        ResponseEntity<Map> response = restTemplate.postForEntity(url, request, Map.class);

       

        return response.getBody();
    }
}