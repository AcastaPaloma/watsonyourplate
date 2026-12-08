import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";

export default function NotFound() {
  return (
    <PageIntro title="Folded." description="That page isn't on the table.">
      <div className="mb-16 mt-8">
        <Link href="/sessions" className="text-sm text-ink underline decoration-gray-500 underline-offset-2">
          Back to past sessions
        </Link>
      </div>
    </PageIntro>
  );
}
