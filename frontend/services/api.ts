import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api",
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  register: (email: string, password: string) => api.post("/auth/register", { email, password }),
  login: (email: string, password: string) => api.post("/auth/login", { email, password }),
};

export const notesApi = {
  list: () => api.get("/notes"),
  upload: (formData: FormData) => api.post("/notes/upload", formData),
};

export const aiApi = {
  chat: (message: string, noteId?: string) => api.post("/ai/chat", { message, noteId }),
  summarize: (noteId: string, summaryType = "short") => api.post("/ai/summarize", { noteId, summaryType }),
  generateQuiz: (noteId: string, numQuestions = 5) => api.post("/ai/generate-quiz", { noteId, numQuestions }),
  generateFlashcards: (noteId: string, count = 10) => api.post("/ai/generate-flashcards", { noteId, count }),
};

export const progressApi = {
  dashboard: () => api.get("/progress/dashboard"),
  analytics: () => api.get("/progress/analytics"),
  recommendations: () => api.get("/progress/recommendations"),
};
