import axios from "axios";

const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8082/api";

const api = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Ask the AI tutor a question (powered by HuggingFace)
 * @param {string} prompt - The question or prompt
 * @returns {Promise<string>} - Plain text response from the AI
 */
export const askTutor = async (prompt) => {
  if (!prompt || !prompt.trim()) {
    throw new Error("Prompt is required");
  }

  try {
    const res = await api.post(
      "/ai/tutor",
      { prompt: prompt.trim() },
      { responseType: "text" }
    );
    return res.data;
  } catch (error) {
    if (error.response?.status === 500) {
      throw new Error(
        error.response?.data ||
          "AI service error. Please check your API token."
      );
    }
    throw error;
  }
};

/**
 * Chat with AI tutor (with conversation history)
 * @param {string} message - Current user message
 * @param {Array} history - Previous chat messages [{role: 'user'|'assistant', content: string}]
 * @returns {Promise<string>} - Plain text response from the AI
 */
export const tutorChat = async (message, history = []) => {
  if (!message || !message.trim()) {
    throw new Error("Message is required");
  }

  try {
    const res = await api.post(
      "/ai/tutor/chat",
      {
        message: message.trim(),
        history: history || [],
      },
      { responseType: "text" }
    );
    return res.data;
  } catch (error) {
    if (error.response?.status === 500) {
      throw new Error(
        error.response?.data ||
          "AI service error. Please check your API token."
      );
    }
    throw error;
  }
};
