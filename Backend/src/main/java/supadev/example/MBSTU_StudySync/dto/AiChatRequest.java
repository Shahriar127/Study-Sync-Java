package supadev.example.MBSTU_StudySync.dto;

import java.util.List;

public class AiChatRequest {
    private String message;
    private List<AiChatMessage> history;

    public AiChatRequest() {
    }

    public AiChatRequest(String message, List<AiChatMessage> history) {
        this.message = message;
        this.history = history;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public List<AiChatMessage> getHistory() {
        return history;
    }

    public void setHistory(List<AiChatMessage> history) {
        this.history = history;
    }
}
