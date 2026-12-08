import { PageIntro } from "@/components/PageIntro";
import { SessionGrid } from "@/components/SessionCard";
import { site } from "@/data/site";
import { getSessions } from "@/data/sessions";

export default function Home() {
  return (
    <PageIntro title={site.name} description={site.description}>
      <SessionGrid sessions={getSessions()} />
    </PageIntro>
  );
}
