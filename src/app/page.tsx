import Link from "next/link";
import { TodaysGames } from "@/components/TodaysGames";
import { tournaments } from "@/lib/mock-data";
import type { Tournament } from "@/lib/types";

type Status = "live" | "upcoming" | "complete";

export default function HomePage() {
  const today = todayLocalISO();
  const sorted = [...tournaments].sort((a, b) => {
    const order: Record<Status, number> = { live: 0, upcoming: 1, complete: 2 };
    const sa = tournamentStatus(a, today);
    const sb = tournamentStatus(b, today);
    if (order[sa] !== order[sb]) return order[sa] - order[sb];
    return a.startDate.localeCompare(b.startDate);
  });

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-8 md:py-12">
          <p className="text-xl md:text-3xl font-bold uppercase tracking-[0.12em] text-baseball-red">
            Morgan County Baseball League
          </p>
          <h1 className="font-display text-4xl md:text-6xl uppercase mt-3 leading-none tracking-tight text-ink">
            Tournaments
          </h1>
          <p className="mt-3 text-sm md:text-base text-muted">
            End-of-season tournament brackets, schedules, and results.
          </p>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8">
          <section>
            <h2 className="font-display text-2xl uppercase tracking-tight text-ink mb-5">
              Divisions
            </h2>
            <ul className="space-y-3">
              {sorted.map((t) => {
                const status = tournamentStatus(t, today);
                return (
                  <li key={t.id}>
                    <Link
                      href={`/t/${t.slug}`}
                      className="block bg-surface border border-line rounded-md p-5 hover:border-line-strong transition-colors group"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-3 min-w-0">
                          <h3 className="font-display text-2xl uppercase tracking-tight text-ink group-hover:text-baseball-red transition-colors truncate">
                            {t.division}
                          </h3>
                          <StatusBadge status={status} />
                        </div>
                        <span className="text-xs font-medium uppercase tracking-widest text-muted shrink-0">
                          {t.teams.length} teams
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-muted">
                        <span className="text-ink-soft font-medium">
                          {t.parkName}
                        </span>
                        <span className="mx-2 text-muted-soft">·</span>
                        <span>{formatDateRange(t.startDate, t.endDate)}</span>
                      </p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
          <TodaysGames tournaments={tournaments} today={today} />
        </div>
      </main>
      <footer className="border-t border-line mt-16 py-6">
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

function StatusBadge({ status }: { status: Status }) {
  const styles: Record<Status, string> = {
    live: "bg-baseball-red text-white",
    upcoming: "bg-line text-ink-soft",
    complete: "bg-champion-gold-light text-champion-gold-dark",
  };
  const labels: Record<Status, string> = {
    live: "Live",
    upcoming: "Upcoming",
    complete: "Complete",
  };
  return (
    <span
      className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm shrink-0 ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

function tournamentStatus(t: Tournament, today: string): Status {
  if (t.championTeamId) return "complete";
  if (today < t.startDate) return "upcoming";
  if (today > t.endDate) return "complete";
  return "live";
}

function todayLocalISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatDateRange(start: string, end: string): string {
  const [sy, sm, sd] = start.split("-").map(Number);
  const [, em, ed] = end.split("-").map(Number);
  const startDate = new Date(sy, sm - 1, sd);
  const startStr = startDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
  if (sm === em) return `${startStr}–${ed}, ${sy}`;
  const endDate = new Date(sy, em - 1, ed);
  return `${startStr} – ${endDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })}, ${sy}`;
}
