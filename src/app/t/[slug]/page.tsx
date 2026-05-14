import Link from "next/link";
import { notFound } from "next/navigation";
import { Bracket } from "@/components/Bracket";
import { PrintButton } from "@/components/PrintButton";
import { RecordsSidebar } from "@/components/RecordsSidebar";
import { TournamentHeader } from "@/components/TournamentHeader";
import { getTournamentBySlug, tournaments } from "@/lib/mock-data";

export function generateStaticParams() {
  return tournaments.map((t) => ({ slug: t.slug }));
}

export default async function TournamentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tournament = getTournamentBySlug(slug);
  if (!tournament) notFound();

  return (
    <div className="min-h-screen bg-cream">
      <TournamentHeader tournament={tournament} />
      <main className="mx-auto max-w-6xl px-6 py-10 print:px-0 print:py-2 print:max-w-none">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 print:grid-cols-1">
          <section>
            <div className="flex items-baseline justify-between mb-5 print:hidden">
              <h2 className="font-display text-2xl uppercase tracking-tight text-ink">
                Bracket
              </h2>
              <div className="flex items-center gap-5">
                <PrintButton />
                <Link
                  href="/"
                  className="text-xs font-semibold uppercase tracking-widest text-muted hover:text-baseball-red transition-colors"
                >
                  ← All Divisions
                </Link>
              </div>
            </div>
            <Bracket tournament={tournament} />
          </section>
          <div className="print:hidden">
            <RecordsSidebar tournament={tournament} />
          </div>
        </div>
      </main>
      <footer className="border-t border-line mt-16 py-6 print:hidden">
        <div className="mx-auto max-w-6xl px-6 text-xs text-muted-soft">
          Morgan County Baseball League ·{" "}
          <span className="text-muted">
            Tournament results updated after each game.
          </span>
        </div>
      </footer>
    </div>
  );
}
