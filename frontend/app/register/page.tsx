"use client";
import { useState } from "react";
import { authApi } from "@/services/api";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const { data } = await authApi.register(email, password);
      localStorage.setItem("token", data.token);
      window.location.href = "/dashboard";
    } catch {
      setError("Could not create account");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-8">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-semibold">Create Account</h1>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border px-3 py-2"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border px-3 py-2"
          required
        />
        <button type="submit" className="w-full rounded-lg bg-indigo-600 py-2 text-white hover:bg-indigo-700">
          Sign Up
        </button>
      </form>
    </main>
  );
}
