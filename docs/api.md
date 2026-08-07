# API Reference

Base URL: `/api`. All routes except `/auth/*` and `/health` require
`Authorization: Bearer <token>`.

## Auth
| Method | Path | Body |
|---|---|---|
| POST | /auth/register | `{ email, password }` |
| POST | /auth/login | `{ email, password }` |
| POST | /auth/logout | — |

## Users
| Method | Path | Body |
|---|---|---|
| GET | /users/profile | — |
| PUT | /users/profile | `{ display_name?, avatar_url? }` |

## Notes
| Method | Path | Body |
|---|---|---|
| POST | /notes/upload | multipart: `file`, `title?`, `subject_id?` |
| GET | /notes | — |
| GET | /notes/:id | — |
| PUT | /notes/:id | `{ title?, subject_id? }` |
| DELETE | /notes/:id | — |

## AI
| Method | Path | Body |
|---|---|---|
| POST | /ai/chat | `{ message, conversationId?, noteId? }` |
| POST | /ai/summarize | `{ noteId, summaryType }` (`short`\|`detailed`\|`exam`) |
| POST | /ai/generate-quiz | `{ noteId, numQuestions?, difficulty?, questionTypes? }` |
| POST | /ai/generate-flashcards | `{ noteId, count? }` |

## Quizzes
| Method | Path | Body |
|---|---|---|
| GET | /quizzes | — |
| GET | /quizzes/:id | — |
| POST | /quizzes/:id/submit | `{ answers: [{ questionId, answer }] }` |

## Progress
| Method | Path |
|---|---|
| GET | /progress/dashboard |
| GET | /progress/analytics |
| GET | /progress/recommendations |

## Achievements
| Method | Path |
|---|---|
| GET | /achievements |
