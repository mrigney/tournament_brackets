import Link from "next/link";
import type { Tournament } from "@/lib/types";
import {
  formatDateRange,
  getChampionTeam,
  getTournamentStatus,
} from "@/lib/tournament-utils";

type Props = { tournament: Tournament };

export function TournamentCard({ tournament }: Props) {
  const status = getTournamentStatus(tournament);
  const champion = getChampionTeam(tournament);

  return (
    <Link
      href={`/t/${tournament.slug}`}
      className="group block bg-surface border border-line rounded-md p-6 hover:border-baseball-red hover:shadow-[0_4px_16px_-8px_rgba(200,16,46,0.25)] transition-all"
    >
      <StatusBadge status={status} />
      <h3 className="font-display text-3xl md:text-4xl uppercase leading-none tracking-tight text-ink mt-3">
        {tournament.division}
      </h3>
      <p className="text-sm text-muted mt-3">
        <span className="font-medium text-ink-soft">{tournament.parkName}</span>
        <span className="mx-2 text-muted-soft">·</span>
        <span>{formatDateRange(tournament.startDate, tournament.endDate)}</span>
      </p>
      {status === "completed" && champion && (
        <div className="mt-4 pt-4 border-t border-line">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-baseball-red-dark">
            Champion
          </p>
          <p className="font-display text-xl uppercase mt-1 text-ink">
            {champion.name}
          </p>
        </div>
      )}
      <p className="mt-5 text-xs font-medium text-muted group-hover:text-baseball-red transition-colors flex items-center gap-1.5">
        View bracket
        <span aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform">
          →
        </span>
      </p>
    </Link>
  );
}

function StatusBadge({ status }: { status: "upcoming" | "in_progress" | "completed" }) {
  if (status === "in_progress") {
    return (
      <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-baseball-red">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-baseball-red opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-baseball-red" />
        </span>
        In Progress
      </div>
    );
  }
  if (status === "completed") {
    return (
      <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-champion-gold-dark">
        <TrophyIcon className="w-3 h-3" />
        Final
      </div>
    );
  }
  return (
    <div className="inline-flex items-center text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
      Upcoming
    </div>
  );
}

function TrophyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 4h-2V2H7v2H5C3.9 4 3 4.9 3 6v3c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-2.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 13.63 21 11.55 21 9V6c0-1.1-.9-2-2-2zM5 9V6h2v5.82C5.84 11.34 5 10.27 5 9zm14 0c0 1.27-.84 2.34-2 2.82V6h2v3z" />
    </svg>
  );
}
