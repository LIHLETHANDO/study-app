# StudyMind AI 🤖📚

An AI-powered study platform that turns notes into personalized learning resources — AI tutoring, summarization, quiz generation, flashcards, learning analytics, and gamification, built as a full-stack RAG application.

## Features

- 🤖 AI Tutor / Chatbot (RAG over your own notes)
- 📄 Smart Notes (PDF, TXT, DOCX, MD, CSV upload + parsing)
- 📝 AI Summarization
- 🧠 AI Quiz Generator
- 🃏 Flashcards (spaced repetition friendly)
- 📊 Learning Analytics Dashboard
- 🏆 Gamification (XP, levels, streaks, achievements)
- 🎯 Personalized Recommendations

## Tech Stack

| Layer      | Tech                                  |
|------------|----------------------------------------|
| Frontend   | Next.js, TypeScript, Tailwind CSS      |
| Backend    | Node.js + Express (or FastAPI)         |
| Database   | PostgreSQL / Supabase (pgvector)       |
| AI         | OpenAI / Gemini API, RAG               |
| Storage    | Supabase Storage                       |
| Deployment | Vercel (frontend), Render/Railway (backend) |

## Project Structure

```
studymind-ai/
├── frontend/       # Next.js app
├── backend/        # Express/FastAPI API
├── database/       # SQL schema, migrations, seeds
├── tests/          # Frontend + backend tests
├── docs/           # Architecture & API docs
├── docker-compose.yml
└── .env.example
```

See `docs/architecture.md` for the system design and `docs/api.md` for the API reference.

## Getting Started

```bash
# 1. Clone and install
git clone <your-repo-url>
cd studymind-ai

# 2. Copy environment variables
cp .env.example .env

# 3. Install dependencies
cd frontend && npm install
cd ../backend && npm install

# 4. Set up the database
psql -d your_db -f database/schema.sql

# 5. Run dev servers
cd backend && npm run dev
cd frontend && npm run dev
```

## Roadmap

- [ ] Auth (JWT/session)
- [ ] Notes upload + text extraction
- [ ] Embeddings + vector search (pgvector)
- [ ] AI tutor chat (RAG)
- [ ] Summarization endpoint
- [ ] Quiz generator
- [ ] Flashcards
- [ ] Analytics dashboard
- [ ] Gamification (XP/streaks/badges)
- [ ] Recommendation engine
- [ ] Deployment

## License

MIT
