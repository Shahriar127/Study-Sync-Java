package supadev.example.MBSTU_StudySync.service;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;

import supadev.example.MBSTU_StudySync.dto.AiChatMessage;

@Service
public class AiService {
    private static final URI HF_API_URI = URI.create("https://router.huggingface.co/v1/chat/completions");
    private static final String MODEL = "meta-llama/Llama-3.1-8B-Instruct";

    private final ObjectMapper objectMapper;
    private final HttpClient httpClient;
    private final String apiKey;

    public AiService(ObjectMapper objectMapper, @Value("${huggingface.api.token:}") String apiKey) {
        this.objectMapper = objectMapper;
        this.httpClient = HttpClient.newHttpClient();
        this.apiKey = normalizeApiKey(apiKey);
    }

    public String askTutor(String prompt) {
        if (prompt == null || prompt.isBlank()) {
            throw new IllegalArgumentException("Prompt is required");
        }
        return callHuggingFace(prompt);
    }

    public String tutorChat(String message, List<AiChatMessage> history) {
        if (message == null || message.isBlank()) {
            throw new IllegalArgumentException("Message is required");
        }

        String systemPrompt = "You are an AI tutor. Explain concepts simply and clearly. " +
                "Keep answers brief and educational. Do not provide full assignment solutions. " +
                "If asked for homework help, guide the student instead of giving direct answers.";

        List<AiChatMessage> messages = new ArrayList<>();
        
        // Add system prompt
        messages.add(new AiChatMessage("system", systemPrompt));
        
        // Add last 6 messages from history if available
        if (history != null && !history.isEmpty()) {
            int start = Math.max(0, history.size() - 6);
            messages.addAll(history.subList(start, history.size()));
        }
        
        // Add current user message
        messages.add(new AiChatMessage("user", message.trim()));

        return callHuggingFaceWithHistory(messages);
    }

    public String generateQuiz(String topic) {
        if (topic == null || topic.isBlank()) {
            throw new IllegalArgumentException("Topic is required");
        }
        String prompt = "Generate 3 multiple-choice quiz questions about: " + topic.trim() + 
                        ". Format each question with the question text and 4 options (A, B, C, D) and the correct answer.";
        return callHuggingFace(prompt);
    }

    public String generateFeedback(String content) {
        if (content == null || content.isBlank()) {
            throw new IllegalArgumentException("Content is required");
        }
        String prompt = "Provide constructive feedback on the following work. Point out strengths and areas for improvement: " + content.trim();
        return callHuggingFace(prompt);
    }

    private String callHuggingFace(String prompt) {
        if (apiKey.isBlank()) {
            throw new IllegalStateException("HUGGINGFACE_API_TOKEN is not set");
        }

        ObjectNode requestBody = objectMapper.createObjectNode();
        requestBody.put("model", MODEL);
        
        ArrayNode messages = requestBody.putArray("messages");
        ObjectNode userMessage = messages.addObject();
        userMessage.put("role", "user");
        userMessage.put("content", prompt.trim());

        HttpRequest request = HttpRequest.newBuilder()
                .uri(HF_API_URI)
                .header("Authorization", "Bearer " + apiKey)
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(requestBody.toString()))
                .build();

        try {
            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() < 200 || response.statusCode() >= 300) {
                String body = response.body() == null ? "" : response.body().trim();
                String detail = body.isBlank() ? "" : " - " + body;
                throw new IllegalStateException(
                        "HuggingFace request failed with status " + response.statusCode() + detail
                );
            }
            return extractText(response.body());
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new IllegalStateException("HuggingFace request interrupted", e);
        } catch (IOException e) {
            throw new IllegalStateException("HuggingFace request failed", e);
        }
    }

    public boolean isApiKeyConfigured() {
        return !apiKey.isBlank();
    }

    private String callHuggingFaceWithHistory(List<AiChatMessage> messages) {
        if (apiKey.isBlank()) {
            throw new IllegalStateException("HUGGINGFACE_API_TOKEN is not set");
        }

        ObjectNode requestBody = objectMapper.createObjectNode();
        requestBody.put("model", MODEL);
        
        ArrayNode messagesArray = requestBody.putArray("messages");
        for (AiChatMessage msg : messages) {
            ObjectNode msgObj = messagesArray.addObject();
            msgObj.put("role", msg.getRole());
            msgObj.put("content", msg.getContent());
        }

        HttpRequest request = HttpRequest.newBuilder()
                .uri(HF_API_URI)
                .header("Authorization", "Bearer " + apiKey)
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(requestBody.toString()))
                .build();

        try {
            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() < 200 || response.statusCode() >= 300) {
                String body = response.body() == null ? "" : response.body().trim();
                String detail = body.isBlank() ? "" : " - " + body;
                throw new IllegalStateException(
                        "HuggingFace request failed with status " + response.statusCode() + detail
                );
            }
            return extractText(response.body());
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new IllegalStateException("HuggingFace request interrupted", e);
        } catch (IOException e) {
            throw new IllegalStateException("HuggingFace request failed", e);
        }
    }

    private String extractText(String responseBody) {
        try {
            JsonNode root = objectMapper.readTree(responseBody);

            JsonNode choices = root.path("choices");
            if (choices.isArray() && choices.size() > 0) {
                JsonNode firstChoice = choices.get(0);
                JsonNode message = firstChoice.path("message");
                JsonNode content = message.path("content");
                if (content != null && !content.isNull()) {
                    String text = content.asText("").trim();
                    if (!text.isBlank()) {
                        return text;
                    }
                }
            }

            return "";
        } catch (IOException e) {
            throw new IllegalStateException("Failed to parse HuggingFace response", e);
        }
    }

    private String normalizeApiKey(String apiKey) {
        if (apiKey == null) {
            return "";
        }
        String cleaned = apiKey.trim();
        if ((cleaned.startsWith("\"") && cleaned.endsWith("\""))
                || (cleaned.startsWith("'") && cleaned.endsWith("'"))) {
            cleaned = cleaned.substring(1, cleaned.length() - 1).trim();
        }
        return cleaned;
    }
}
