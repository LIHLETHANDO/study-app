# StudyMind AI

StudyMind AI is a full-stack AI-powered study platform designed to help students turn their existing learning materials into personalized study resources.

Instead of relying on students to manually create summaries, quizzes, flashcards, and revision plans, StudyMind AI uses AI to analyze uploaded study material and generate resources based on the content they are actually learning.

The application combines a modern frontend, REST API, PostgreSQL database, document processing, AI services, vector search, authentication, and learning analytics.

## Project Overview

Students often have large amounts of study material but struggle to organize it, identify important concepts, and know what they should focus on when preparing for tests and exams.

StudyMind AI addresses this by allowing users to upload their learning materials and interact with them through an AI-powered learning environment.

Users can:

* Upload their study materials
* Ask questions about their notes
* Generate summaries
* Create quizzes
* Generate flashcards
* Track quiz performance
* Monitor their learning progress
* Identify weak areas
* Receive personalized study recommendations
* Earn XP and achievements as they study

The goal is to create a study platform that combines productivity, artificial intelligence, and analytics into one application.

---

## Features

### AI Tutor

The AI Tutor allows users to ask questions about their uploaded study materials.

Features include:

* Conversational AI tutoring
* Context-aware answers
* Follow-up questions
* Explanations of difficult concepts
* Simplified explanations
* Examples based on uploaded material
* RAG-based responses using the user's notes
* Conversation history

The tutor is designed to work with the student's own learning material rather than functioning only as a general-purpose chatbot.

### Smart Notes

Users can upload and organize their learning materials.

Supported formats include:

* PDF
* TXT
* DOCX
* Markdown
* CSV

The system extracts text from uploaded files and processes the content so that it can be searched and used by the AI system.

Users can:

* Create subjects
* Organize notes by subject
* View uploaded documents
* Search notes
* Delete notes
* Generate resources from specific notes

### AI Summarization

Users can generate summaries from their learning materials.

The system can produce:

* Short summaries
* Detailed summaries
* Key concepts
* Important definitions
* Main points
* Exam-focused revision notes

### AI Quiz Generator

StudyMind AI can automatically generate quizzes from uploaded study material.

Quiz options can include:

* Multiple-choice questions
* True/false questions
* Short-answer questions
* Different difficulty levels
* Custom number of questions
* Subject-specific quizzes
* Topic-specific quizzes

After completing a quiz, the system records the user's performance and uses the results to improve future recommendations.

### Flashcards

The platform can generate flashcards automatically from notes.

Flashcards include:

* Questions and answers
* Key definitions
* Important concepts
* Difficulty ratings
* Review history

The system is designed to support spaced repetition so that users can spend more time reviewing concepts they struggle with.

### Learning Analytics

The analytics dashboard provides an overview of the user's study activity.

Metrics include:

* Total study sessions
* Total study time
* Average quiz score
* Quiz completion rate
* Questions answered
* Topics completed
* Strongest subjects
* Weakest subjects
* XP earned
* Current study streak
* Weekly activity

The dashboard also provides visualizations showing how performance changes over time.

### Personalized Recommendations

StudyMind AI analyzes user activity and quiz results to recommend what the user should study next.

Recommendations can be based on:

* Low quiz scores
* Frequently incorrect questions
* Topics that have not been reviewed recently
* Weak subjects
* Upcoming revision goals
* Previous study activity

For example:

```text
You scored 58% on Database Normalization.

Recommended:
1. Review 1NF, 2NF and 3NF
2. Complete the Database Normalization flashcards
3. Take the intermediate normalization quiz
```

### Gamification

The platform uses gamification to encourage consistent studying.

Users can earn:

* XP
* Levels
* Study streaks
* Achievements
* Completion milestones

Example achievements:

```text
First Quiz
100 XP Earned
7 Day Study Streak
Quiz Master
Notes Organized
Subject Completed
Perfect Score
```

---

# Frontend

The frontend is responsible for the user interface and interaction with the platform.

### Technologies

* Next.js
* React
* TypeScript
* Tailwind CSS
* Recharts

### Frontend Responsibilities

The frontend handles:

* User authentication screens
* Dashboard
* Notes management
* AI Tutor interface
* Quiz interface
* Flashcard interface
* Analytics dashboard
* Progress tracking
* Achievements
* Profile and settings
* API communication
* Form validation
* Loading states
* Error states
* Responsive layouts

### Main Pages

```text
Landing Page
│
├── Login
├── Register
│
└── Dashboard
    │
    ├── AI Tutor
    ├── Notes
    ├── Summaries
    ├── Quizzes
    ├── Flashcards
    ├── Analytics
    ├── Recommendations
    ├── Achievements
    └── Profile
```

The frontend follows a component-based architecture to make the application easier to maintain and extend.

---

# Backend

The backend provides the API and handles the application's business logic.

### Technologies

* Node.js
* Express
* PostgreSQL
* Supabase
* pgvector

### Backend Responsibilities

The backend handles:

* Authentication
* Authorization
* User management
* CRUD operations
* File uploads
* Document processing
* AI API requests
* RAG processing
* Quiz generation
* Quiz scoring
* Flashcard generation
* Progress tracking
* Analytics calculations
* XP and achievements
* Personalized recommendations
* Database communication
* Error handling
* API validation

### API Structure

```text
/api/auth
    POST   /register
    POST   /login
    POST   /logout

/api/users
    GET    /profile
    PUT    /profile

/api/subjects
    GET    /
    POST   /
    PUT    /:id
    DELETE /:id

/api/notes
    GET    /
    POST   /upload
    GET    /:id
    DELETE /:id

/api/ai
    POST   /chat
    POST   /summarize
    POST   /generate-quiz
    POST   /generate-flashcards

/api/quizzes
    GET    /
    GET    /:id
    POST   /:id/submit

/api/flashcards
    GET    /
    POST   /
    PUT    /:id/review

/api/progress
    GET    /dashboard
    GET    /analytics

/api/recommendations
    GET    /

/api/achievements
    GET    /
```

---

# Database

StudyMind AI uses PostgreSQL for storing application data.

### Main Tables

```text
users
profiles
subjects
notes
note_chunks
conversations
messages
summaries
quizzes
questions
quiz_attempts
flashcards
flashcard_reviews
study_sessions
user_progress
achievements
user_achievements
```

### Relationships

A user can have multiple subjects.

```text
User
 |
 ├── Subjects
 │     |
 │     ├── Notes
 │     ├── Quizzes
 │     └── Flashcards
 │
 ├── Study Sessions
 ├── Quiz Attempts
 ├── Conversations
 └── Achievements
```

The database demonstrates:

* Relational database design
* Primary keys
* Foreign keys
* One-to-many relationships
* Indexing
* Aggregation queries
* Data validation
* Database migrations
* PostgreSQL functions where required

---

# AI Architecture

The AI functionality uses an external AI model such as OpenAI or Gemini.

The application does not simply send every user question directly to the AI model.

Instead, StudyMind AI uses Retrieval-Augmented Generation.

## RAG Workflow

```text
User uploads document
        |
        v
Document text extraction
        |
        v
Text cleaning
        |
        v
Text chunking
        |
        v
Generate embeddings
        |
        v
Store embeddings in pgvector
        |
        v
User asks a question
        |
        v
Generate query embedding
        |
        v
Search for relevant note chunks
        |
        v
Retrieve relevant context
        |
        v
Send context + question to AI
        |
        v
Generate response
        |
        v
Return answer to user
```

This allows the application to retrieve relevant information from the student's own notes before generating a response.

---

# Search

StudyMind AI includes search functionality for learning materials.

Users can search for:

* Notes
* Subjects
* Topics
* Summaries
* Flashcards
* Previous conversations

The advanced search system can use vector embeddings to find content based on meaning rather than only matching exact keywords.

For example, searching:

```text
"normalizing tables"
```

could retrieve notes discussing:

```text
First Normal Form
Second Normal Form
Third Normal Form
Database Normalization
```

even when the exact search phrase does not appear in the notes.

---

# Authentication and Security

Authentication is implemented to ensure that users can securely access their own learning materials.

Security features include:

* User registration
* Login
* Logout
* Password hashing
* Authentication middleware
* Protected API routes
* Protected frontend routes
* Input validation
* File validation
* Environment variables
* Secure API keys
* Authorization checks
* Database-level access controls
* Rate limiting

Users should only be able to access their own notes, conversations, quizzes, progress data, and other private resources.

---

# Analytics

Learning analytics are collected from user activity.

Example metrics:

```text
Quiz Average
     |
     v
78%

Study Time
     |
     v
14.5 hours

Questions Answered
     |
     v
327

Current Streak
     |
     v
8 days
```

The dashboard can visualize:

* Quiz performance over time
* Study activity by week
* Performance by subject
* Strong and weak topics
* Quiz accuracy
* Study streaks
* Learning progress

These analytics turn raw user activity into information that can help students make better study decisions.

---

# Recommendation System

The recommendation engine uses learning activity to identify areas that need attention.

Example logic:

```text
IF quiz_score < 60%
    THEN recommend topic revision

IF topic_accuracy < 70%
    THEN recommend flashcards

IF topic_not_reviewed > X days
    THEN recommend revision

IF user_completes_quiz
    THEN update progress

IF user_achieves_goal
    THEN award XP
```

The recommendation system can later be extended with machine learning to predict which topics a user is most likely to struggle with.

---

# Gamification System

Users earn XP from completing learning activities.

Example:

```text
Complete Quiz       +50 XP
Perfect Score       +100 XP
Study Session       +20 XP
Complete Flashcards +30 XP
Daily Goal          +50 XP
```

XP can be used to calculate levels and unlock achievements.

This creates an additional incentive for students to maintain consistent study habits.

---

# Challenges and Struggle Points

One of the main challenges of this project is making the different systems work together reliably.

### AI Reliability

AI-generated content can sometimes be inaccurate, incomplete, or inconsistent.

This requires careful prompting, context management, validation, and clear separation between generated content and verified user material.

### RAG Implementation

Implementing RAG involves more than simply connecting an AI API.

The application needs to:

* Extract text
* Clean documents
* Split content into chunks
* Generate embeddings
* Store vectors
* Perform similarity searches
* Retrieve relevant context
* Construct prompts
* Generate responses

### File Processing

Different file formats have different structures and extraction requirements.

The backend needs to validate files and handle cases where:

* A file is empty
* Text cannot be extracted
* The format is unsupported
* The file is too large
* The document contains unexpected formatting

### Maintaining User Context

The AI tutor needs to maintain conversation context without sending unnecessary amounts of information to the AI model.

This requires careful management of:

* Conversation history
* Retrieved documents
* Prompt size
* Token usage
* Relevant context

### Analytics

Tracking user activity requires designing the database carefully so that events such as quiz attempts, study sessions, flashcard reviews, and achievements can be connected and analyzed later.

---

# What I Learned

Building StudyMind AI provides experience across multiple areas of software development.

### Frontend Development

* Building reusable React components
* Managing application state
* Creating responsive interfaces
* Connecting frontend applications to APIs
* Handling asynchronous requests
* Building interactive dashboards

### Backend Development

* Designing REST APIs
* Structuring backend applications
* Creating controllers and services
* Implementing middleware
* Validating requests
* Handling errors
* Managing authentication and authorization

### Database Development

* Designing relational schemas
* Writing SQL queries
* Managing relationships
* Working with PostgreSQL
* Creating migrations
* Using indexes
* Working with vector data

### Artificial Intelligence

* Integrating AI APIs
* Prompt engineering
* Embeddings
* Vector search
* Retrieval-Augmented Generation
* Context management
* AI response validation

### Data Analytics

* Collecting user activity data
* Creating meaningful metrics
* Calculating performance indicators
* Building dashboards
* Identifying learning patterns
* Generating recommendations from data

### Software Engineering

* Project architecture
* Separation of concerns
* Environment configuration
* Error handling
* Testing
* Git and GitHub
* API documentation
* Deployment

---

# Project Structure

```text
studymind-ai/
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   ├── lib/
│   └── types/
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   │   ├── ai/
│   │   ├── rag/
│   │   ├── quiz/
│   │   ├── summaries/
│   │   └── recommendations/
│   ├── models/
│   ├── utils/
│   └── config/
│
├── database/
│   ├── migrations/
│   ├── schema.sql
│   └── seed.sql
│
├── tests/
│   ├── frontend/
│   ├── backend/
│   └── integration/
│
├── docs/
│   ├── architecture.md
│   ├── api.md
│   └── database.md
│
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

---

# Getting Started

## Prerequisites

Before running the project, make sure you have:

* Node.js
* npm
* PostgreSQL
* Git
* An OpenAI or Gemini API key
* A Supabase project if using Supabase services

## Installation

Clone the repository:

```bash
git clone <your-repo-url>
cd studymind-ai
```

Install frontend dependencies:

```bash
cd frontend
npm install
```

Install backend dependencies:

```bash
cd ../backend
npm install
```

Create your environment file:

```bash
cp .env.example .env
```

Configure the required environment variables.

Example:

```env
DATABASE_URL=
AI_API_KEY=
SUPABASE_URL=
SUPABASE_ANON_KEY=
JWT_SECRET=
```

Set up the database:

```bash
psql -d your_db -f database/schema.sql
```

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

---

# Testing

Testing is included to improve reliability across the application.

Testing areas include:

* Authentication
* API endpoints
* Database operations
* AI service functions
* Quiz scoring
* Recommendation logic
* React components
* User workflows

Potential testing tools include:

* Jest
* Vitest
* React Testing Library
* Playwright

---

# Deployment

The application can be deployed using:

| Service          | Purpose             |
| ---------------- | ------------------- |
| Vercel           | Frontend            |
| Render / Railway | Backend             |
| Supabase         | PostgreSQL database |
| Supabase Storage | File storage        |
| GitHub           | Source control      |

Environment variables should be configured separately for development and production.

---

# Roadmap

* [ ] User authentication and authorization
* [ ] User profiles
* [ ] Subject management
* [ ] Notes upload
* [ ] PDF and document text extraction
* [ ] Note search
* [ ] Embeddings
* [ ] pgvector integration
* [ ] RAG pipeline
* [ ] AI tutor
* [ ] Conversation history
* [ ] AI summarization
* [ ] AI quiz generation
* [ ] Quiz scoring
* [ ] Flashcard generation
* [ ] Spaced repetition
* [ ] Study sessions
* [ ] Analytics dashboard
* [ ] XP system
* [ ] Levels and achievements
* [ ] Study streaks
* [ ] Personalized recommendations
* [ ] Automated testing
* [ ] Docker configuration
* [ ] API documentation
* [ ] Production deployment

---

# Future Improvements

Future versions of StudyMind AI could include:

* Voice-based AI tutoring
* Speech-to-text questions
* Text-to-speech explanations
* Mobile application
* Calendar-based study planning
* Exam countdowns
* Collaborative study groups
* Shared quizzes
* Teacher dashboards
* Course and module management
* Advanced spaced-repetition algorithms
* More advanced recommendation models
* Machine-learning-based performance prediction
* Real-time notifications
* Offline study mode

---

# Portfolio Value

StudyMind AI demonstrates the ability to build more than a basic CRUD application.

The project combines:

* Full-stack web development
* Frontend engineering
* Backend engineering
* REST API development
* PostgreSQL and SQL
* Authentication
* File processing
* Artificial intelligence
* RAG
* Vector databases
* Search
* Data analytics
* Data visualization
* Recommendation systems
* Testing
* Deployment
* Software architecture

This makes the project suitable for demonstrating skills relevant to **software development, data analytics, data engineering, AI engineering, and full-stack development**.

---

# License

This project is licensed under the MIT License.
