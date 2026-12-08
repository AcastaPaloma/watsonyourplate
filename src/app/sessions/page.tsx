import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { SessionGrid } from "@/components/SessionCard";
import { getSessions } from "@/data/sessions";

export const metadata: Metadata = {
  title: "Past Sessions",
};

export default function SessionsPage() {
  const sessions = getSessions();
  return (
    <PageIntro title="Past Sessions">
      {sessions.length > 0 ? (
        <SessionGrid sessions={sessions} />
      ) : (
        <p className="mb-16 mt-6 text-lg font-extralight leading-8 text-neutral-500">No sessions yet.</p>
      )}
    </PageIntro>
  );
}
