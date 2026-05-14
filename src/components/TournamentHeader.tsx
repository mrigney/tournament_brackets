import type { Tournament } from "@/lib/types";

type Props = { tournament: Tournament };

export function TournamentHeader({ tournament }: Props) {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-8 md:py-12">
        <p className="text-xl md:text-3xl font-bold uppercase tracking-[0.12em] text-baseball-red">
          Morgan County Baseball League
        </p>
        <h1 className="font-display text-4xl md:text-6xl uppercase mt-3 leading-none tracking-tight text-ink">
          {tournament.division}
        </h1>
        <p className="mt-3 text-sm md:text-base text-muted">
          <span className="font-medium text-ink-soft">{tournament.parkName}</span>
          <span className="mx-2 text-muted-soft">·</span>
          <span>{formatDateRange(tournament.startDate, tournament.endDate)}</span>
        </p>
      </div>
    </header>
  );
}

function formatDateRange(start: string, end: string): string {
  const [sy, sm, sd] = start.split("-").map(Number);
  const [, em, ed] = end.split("-").map(Number);
  const startDate = new Date(sy, sm - 1, sd);
  const startStr = startDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
  if (sm === em) {
    return `${startStr}–${ed}, ${sy}`;
  }
  const endDate = new Date(sy, em - 1, ed);
  const endStr = endDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
  return `${startStr} – ${endStr}, ${sy}`;
}
