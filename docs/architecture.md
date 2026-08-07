# Architecture

StudyMind AI is a full-stack app split into three deployable pieces:

```
Next.js (frontend) --> Express API (backend) --> PostgreSQL + pgvector
                                |
                                v
                        OpenAI / Gemini API
```

## Frontend
Next.js App Router, TypeScript, Tailwind CSS. Talks to the backend only
through `services/api.ts` — no direct DB or AI calls from the client.

## Backend
Express REST API. Layered as `routes -> controllers -> services -> db`.
- `routes/` wire URLs to controllers and attach `requireAuth` where needed.
- `controllers/` handle HTTP concerns (parsing req, shaping res).
- `services/` hold business logic (AI calls, chunking, recommendations).
- `config/db.js` is the single PG connection pool.

## RAG pipeline
1. User uploads a note -> `services/notes/textExtraction.js` pulls plain text.
2. `services/ai/embeddings.js` chunks the text and stores vector embeddings
   in `note_chunks` (pgvector).
3. On a tutor question, `services/ai/rag.js` embeds the question, does a
   cosine-similarity search over the user's chunks, and stuffs the top
   matches into the LLM prompt before generating an answer.

## Data model
See `database/schema.sql`. Key relationships:
`users -> notes -> note_chunks` (RAG), `notes -> quizzes -> questions ->
quiz_attempts` (assessment), `notes -> flashcards -> flashcard_reviews`
(spaced repetition), `users -> user_progress` (mastery tracking feeding the
recommendation engine).

## Auth
JWT bearer tokens. `middleware/auth.js` verifies the token and attaches
`req.user`. Swap for session-based auth if preferred — only that middleware
and `controllers/auth.controller.js` need to change.
