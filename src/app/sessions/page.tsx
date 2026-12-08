import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { SessionGrid } from "@/components/SessionCard";
import { getSessions } from "@/data/sessions";

export const metadata: Metadata = {
  title: "Past Sessions",
  description: "Every session we've run, newest first: who presented, what they read, and where to find it.",
};

export default function SessionsPage() {
  return (
    <PageIntro
      title="Past Sessions"
      description="Every session we've run, newest first. Open one for its presenters, topics, and media."
    >
      <SessionGrid sessions={getSessions()} />
    </PageIntro>
  );
}
