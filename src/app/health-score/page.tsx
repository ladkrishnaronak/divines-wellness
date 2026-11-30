import type { Metadata } from "next";
import HealthScore from "@/components/health-score/HealthScore";

// My Health Score — the 10-statement wellness self-assessment.
// Header, hamburger menu, Enroll button and the English / हिन्दी bar come from
// src/app/layout.tsx, so this page looks and behaves like the rest of the site.
export const metadata: Metadata = {
  title: "My Health Score | Divines Wellness Program",
  description: "Rate 10 statements from 0 to 10 and get your wellness score out of 100 with personalized next steps.",
};

export default function HealthScorePage() {
  return <HealthScore />;
}
