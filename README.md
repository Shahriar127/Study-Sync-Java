# Study-Sync-Java

## AI API Integration Plan

This plan adds AI features for both teachers and students with a clear, safe, and practical rollout.

### Recommended APIs (ranked)

1) OpenAI (GPT-4.1 / GPT-4o mini)
	- Best overall quality for tutoring, explanations, and feedback.
	- Strong safety tooling and predictable performance.

2) Anthropic (Claude 3.5 Sonnet)
	- Excellent for long-form feedback and rubric-based grading.

3) Hugging Face Inference (Llama 3.1, Qwen2.5, etc.)
	- Lower cost and more control, but requires more prompt tuning.

If you want the fastest, highest-quality results, use OpenAI. If cost control is the priority, start with HF.

---

## Feature Roadmap

### Student Features (Phase 1)

- Tutor Q&A: Ask questions about a topic or assignment.
- Explain-this: Reword complex topics or errors.
- Practice quiz: Generate short quizzes with hints.

### Teacher Features (Phase 1)

- Quiz/assignment generator from a course outline.
- Rubric-based feedback suggestions.

### Phase 2

- Course-aware answers using retrieval (RAG).
- Summarize common mistakes across submissions.

### Phase 3

- Class analytics (topics students struggle with).
- AI-assisted content planning.

---

## Architecture Overview

### Backend

- Add an AI service layer (AiService).
- Add controller endpoints:
  - POST /api/ai/tutor
  - POST /api/ai/explain
  - POST /api/ai/quiz
  - POST /api/ai/grade

### Data Flow

User request -> Backend -> AI API -> Response

Add role checks and rate limits to prevent misuse.

---

## Retrieval (RAG) for Course-Aware Responses

1) Store syllabus, notes, and assignments as text chunks.
2) Create embeddings for those chunks.
3) Retrieve top-k chunks per request.
4) Include chunks in the AI prompt.

Minimal options:
- Use PostgreSQL with pgvector or a simple chunk table.
- Store embeddings from the same AI provider.

---

## Prompt Safety Rules

### For Students

- Do not provide full solutions to assignments.
- Provide hints, steps, and explanations only.

### For Teachers

- Generate feedback aligned to rubric.
- Do not reveal private student data in summaries.

---

## Security and Privacy

- Do not send passwords, tokens, or private IDs to AI.
- Redact emails and student IDs in prompts.
- Log requests for audit and abuse detection.

---

## Model Strategy (Suggested)

- Use a smaller model for chat and summaries.
- Use a stronger model for grading feedback.

Example (OpenAI):
- Tutor Q&A: gpt-4.1-mini
- Grading: gpt-4.1
- Embeddings: text-embedding-3-small

---

## Testing Checklist

- AI endpoints respond in under 3 seconds for normal loads.
- No sensitive data leaks in prompts or logs.
- Student responses avoid full answer dumps.
- Role-based permissions enforced for teacher-only tools.

---

## Next Steps

1) Choose the provider (OpenAI, Anthropic, or HF).
2) Add the AI service layer and API endpoints.
3) Add a minimal UI for students and teachers.
4) Expand to RAG in Phase 2.