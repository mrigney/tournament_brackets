import type { Team, Tournament } from "@/lib/types";

type Props = {
  tournament: Tournament;
  teamsById: Record<string, Team>;
  col: number;
  row: number;
  ref?: React.Ref<HTMLDivElement>;
};

export function ChampionCard({ tournament, teamsById, col, row, ref }: Props) {
  const year = Number(tournament.startDate.slice(0, 4));
  const champion = tournament.championTeamId
    ? teamsById[tournament.championTeamId]
    : null;

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-md border-2 border-baseball-red bg-gradient-to-br from-champion-gold-light to-champion-gold p-5 shadow-md z-10"
      style={{ gridColumn: col, gridRow: `${row} / span 2` }}
    >
      <div className="flex items-center gap-1.5 text-baseball-red-dark">
        <TrophyIcon className="w-4 h-4" />
        <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
          Champion {year}
        </span>
      </div>
      <p className="font-display text-2xl uppercase mt-3 leading-tight text-ink">
        {champion?.name ?? "TBD"}
      </p>
      {champion ? (
        <p className="text-[11px] text-baseball-red-dark mt-1 font-medium">
          Seed #{champion.seed} · {champion.wins}–{champion.losses} regular season
        </p>
      ) : (
        <p className="text-[11px] text-baseball-red-dark/70 mt-1 italic">
          Awaiting championship game
        </p>
      )}
    </div>
  );
}

function TrophyIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 4h-2V2H7v2H5C3.9 4 3 4.9 3 6v3c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-2.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 13.63 21 11.55 21 9V6c0-1.1-.9-2-2-2zM5 9V6h2v5.82C5.84 11.34 5 10.27 5 9zm14 0c0 1.27-.84 2.34-2 2.82V6h2v3z" />
    </svg>
  );
}
