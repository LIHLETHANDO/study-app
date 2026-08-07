import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8 text-center">
      <h1 className="text-4xl font-bold">StudyMind AI 🤖📚</h1>
      <p className="max-w-xl text-lg text-gray-600 dark:text-gray-400">
        Turn your notes into an AI tutor, quizzes, flashcards, and a personalized study plan.
      </p>
      <div className="flex gap-4">
        <Link href="/register" className="rounded-lg bg-indigo-600 px-5 py-2.5 text-white hover:bg-indigo-700">
          Get Started
        </Link>
        <Link href="/login" className="rounded-lg border px-5 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-900">
          Log In
        </Link>
      </div>
    </main>
  );
}
