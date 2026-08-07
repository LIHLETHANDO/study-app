import "../styles/globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "StudyMind AI",
  description: "Turn your notes into personalized study resources.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
