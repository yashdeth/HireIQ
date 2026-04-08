package com.hireiq.service.impl;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hireiq.entity.InterviewEvaluation;
import com.hireiq.entity.Resume;
import com.hireiq.entity.ResumeAnalysis;
import com.hireiq.enums.InterviewDifficulty;
import com.hireiq.exception.AIServiceException;
import com.hireiq.service.AIService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class AIServiceImpl implements AIService {

    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.url}")
    private String apiUrl;

    private static final String PROMPT_ANALYZE_RESUME = """
            Analyze the following resume and provide a structured JSON response with:
            - atsScore (0-100 integer)
            - strengths (string)
            - weaknesses (string)
            - missingSkills (object with skill categories)
            - improvementSuggestions (string)
            - summary (string)
            Resume text: %s
            Job description: %s
            Return only valid JSON.
            """;

    private static final String PROMPT_EXTRACT_SKILLS = """
            Extract all technical and soft skills from the following resume text.
            Return a JSON array of skill strings.
            Resume: %s
            """;

    private static final String PROMPT_GENERATE_QUESTIONS = """
            Generate %d interview questions (difficulty: %s) based on the resume and job description.
            Resume: %s
            Job: %s
            Return a JSON array of question strings.
            """;

    private static final String PROMPT_EVALUATE_ANSWER = """
            Evaluate the candidate's answer to the interview question.
            Question: %s
            Answer: %s
            Provide a JSON response with:
            - correctnessScore (0-100 integer)
            - communicationScore (0-100)
            - technicalScore (0-100)
            - strengths (string)
            - weaknesses (string)
            - suggestion (string)
            """;

    @Override
    public ResumeAnalysis analyzeResume(Resume resume, String jobDescription) {
        String prompt = String.format(PROMPT_ANALYZE_RESUME, resume.getExtractedText(), jobDescription != null ? jobDescription : "None");
        JsonNode response = callGemini(prompt);
        try {
            JsonNode data = response.path("candidates").get(0).path("content").path("parts").get(0).path("text");
            String jsonStr = data.asText();
            // Clean markdown if present
            jsonStr = jsonStr.replaceAll("```json|```", "").trim();
            JsonNode parsed = objectMapper.readTree(jsonStr);
            ResumeAnalysis analysis = new ResumeAnalysis();
            analysis.setAtsScore(parsed.has("atsScore") ? parsed.get("atsScore").asInt() : 0);
            analysis.setStrengths(parsed.has("strengths") ? parsed.get("strengths").asText() : "");
            analysis.setWeaknesses(parsed.has("weaknesses") ? parsed.get("weaknesses").asText() : "");
            analysis.setMissingSkills(parsed.has("missingSkills") ? objectMapper.convertValue(parsed.get("missingSkills"), Map.class) : new HashMap<>());
            analysis.setImprovementSuggestions(parsed.has("improvementSuggestions") ? parsed.get("improvementSuggestions").asText() : "");
            analysis.setSummary(parsed.has("summary") ? parsed.get("summary").asText() : "");
            return analysis;
        } catch (Exception e) {
            log.error("Failed to parse AI response: {}", e.getMessage());
            throw new AIServiceException("Failed to analyze resume", e);
        }
    }

    @Override
    public List<String> extractSkills(String resumeText) {
        String prompt = String.format(PROMPT_EXTRACT_SKILLS, resumeText);
        JsonNode response = callGemini(prompt);
        try {
            String jsonStr = response.path("candidates").get(0).path("content").path("parts").get(0).path("text").asText()
                    .replaceAll("```json|```", "").trim();
            JsonNode parsed = objectMapper.readTree(jsonStr);
            List<String> skills = new ArrayList<>();
            if (parsed.isArray()) {
                for (JsonNode node : parsed) {
                    skills.add(node.asText());
                }
            }
            return skills;
        } catch (Exception e) {
            log.error("Failed to extract skills: {}", e.getMessage());
            return List.of();
        }
    }

    @Override
    public List<String> generateInterviewQuestions(String resumeText, String jobDescription, InterviewDifficulty difficulty, int count) {
        String prompt = String.format(PROMPT_GENERATE_QUESTIONS, count, difficulty.name(), resumeText, jobDescription != null ? jobDescription : "None");
        JsonNode response = callGemini(prompt);
        try {
            String jsonStr = response.path("candidates").get(0).path("content").path("parts").get(0).path("text").asText()
                    .replaceAll("```json|```", "").trim();
            JsonNode parsed = objectMapper.readTree(jsonStr);
            List<String> questions = new ArrayList<>();
            if (parsed.isArray()) {
                for (JsonNode node : parsed) {
                    questions.add(node.asText());
                }
            }
            return questions;
        } catch (Exception e) {
            log.error("Failed to generate questions: {}", e.getMessage());
            return List.of();
        }
    }

    @Override
    public InterviewEvaluation evaluateAnswer(String question, String answer) {
        String prompt = String.format(PROMPT_EVALUATE_ANSWER, question, answer);
        JsonNode response = callGemini(prompt);
        try {
            String jsonStr = response.path("candidates").get(0).path("content").path("parts").get(0).path("text").asText()
                    .replaceAll("```json|```", "").trim();
            JsonNode parsed = objectMapper.readTree(jsonStr);
            InterviewEvaluation evaluation = new InterviewEvaluation();
            evaluation.setCorrectnessScore(parsed.has("correctnessScore") ? parsed.get("correctnessScore").asInt() : 0);
            evaluation.setCommunicationScore(parsed.has("communicationScore") ? parsed.get("communicationScore").asInt() : 0);
            evaluation.setTechnicalScore(parsed.has("technicalScore") ? parsed.get("technicalScore").asInt() : 0);
            evaluation.setStrengths(parsed.has("strengths") ? parsed.get("strengths").asText() : "");
            evaluation.setWeaknesses(parsed.has("weaknesses") ? parsed.get("weaknesses").asText() : "");
            evaluation.setSuggestion(parsed.has("suggestion") ? parsed.get("suggestion").asText() : "");
            return evaluation;
        } catch (Exception e) {
            log.error("Failed to evaluate answer: {}", e.getMessage());
            InterviewEvaluation fallback = new InterviewEvaluation();
            fallback.setCorrectnessScore(50);
            fallback.setCommunicationScore(50);
            fallback.setTechnicalScore(50);
            fallback.setStrengths("Unable to evaluate");
            fallback.setWeaknesses("Try again");
            fallback.setSuggestion("Contact support");
            return fallback;
        }
    }

    private JsonNode callGemini(String prompt) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("contents", List.of(Map.of("parts", List.of(Map.of("text", prompt)))));
        String url = apiUrl + "?key=" + apiKey;
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
        try {
            ResponseEntity<JsonNode> response = restTemplate.exchange(url, HttpMethod.POST, entity, JsonNode.class);
            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                return response.getBody();
            } else {
                throw new AIServiceException("Gemini API returned error: " + response.getStatusCode());
            }
        } catch (Exception e) {
            log.error("Error calling Gemini API", e);
            throw new AIServiceException("AI service call failed", e);
        }
    }
}