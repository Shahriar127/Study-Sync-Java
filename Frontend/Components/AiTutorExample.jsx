import { useState } from "react";
import { tutorChat } from "../Server/Axios/aiService";

function AiTutorExample() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSendMessage = async (event) => {
    event.preventDefault();
    if (!inputValue.trim()) return;

    setError("");
    setIsLoading(true);

    try {
      // Add user message to chat
      const userMessage = { role: "user", content: inputValue.trim() };
      const updatedMessages = [...messages, userMessage];
      setMessages(updatedMessages);
      const currentInput = inputValue.trim();
      setInputValue("");

      // Get AI response with chat history
      const response = await tutorChat(currentInput, updatedMessages);

      // Add AI response to chat
      const aiMessage = { role: "assistant", content: response };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      setError(err?.message || "Failed to get tutor response");
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setError("");
    setInputValue("");
  };

  return (
    <div className="w-full max-w-2xl space-y-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">AI Tutor Chat</h2>
        {messages.length > 0 && (
          <button
            onClick={clearChat}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Clear Chat
          </button>
        )}
      </div>

      {/* Chat History */}
      <div className="min-h-[300px] max-h-[400px] overflow-y-auto space-y-3 rounded-md border border-gray-100 bg-gray-50 p-3">
        {messages.length === 0 ? (
          <p className="text-center text-sm text-gray-400 py-12">
            Start a conversation with your AI tutor. Ask questions and get helpful explanations!
          </p>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-xs rounded-lg px-3 py-2 text-sm ${
                  msg.role === "user"
                    ? "bg-yellow-600 text-white"
                    : "bg-white text-gray-800 border border-gray-200"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))
        )}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-600 text-sm border border-gray-200 rounded-lg px-3 py-2">
              AI is thinking...
            </div>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && <p className="text-sm text-red-600">{error}</p>}

      {/* Input Form */}
      <form onSubmit={handleSendMessage} className="space-y-2">
        <textarea
          className="min-h-[80px] w-full rounded-md border border-gray-300 p-2 text-sm focus:border-yellow-500 focus:outline-none"
          placeholder="Ask your tutor a question..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={isLoading}
        />
        <button
          type="submit"
          className="rounded-md bg-yellow-600 px-4 py-2 text-sm font-semibold text-white hover:bg-yellow-700 disabled:opacity-60"
          disabled={isLoading || !inputValue.trim()}
        >
          {isLoading ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
}

export default AiTutorExample;
