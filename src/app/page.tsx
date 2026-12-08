import { PageIntro } from "@/components/PageIntro";
import { SessionGrid } from "@/components/SessionCard";
import { site } from "@/data/site";
import { getSessions } from "@/data/sessions";

export default function Home() {
  const sessions = getSessions();
  return (
    <PageIntro title={site.name} description={site.description}>
      {sessions.length > 0 ? <SessionGrid sessions={sessions} /> : null}
    </PageIntro>
  );
}
