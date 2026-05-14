import type { Game, Team } from "@/lib/types";

type Props = {
  game: Game;
  teamsById: Record<string, Team>;
  gamesById: Record<string, Game>;
  ref?: React.Ref<HTMLDivElement>;
};

function teamLabel(
  game: Game,
  slot: "A" | "B",
  teamsById: Record<string, Team>,
  gamesById: Record<string, Game>,
): { name: string; seed?: number; isWinner?: boolean; isTBD?: boolean } {
  const teamId = slot === "A" ? game.teamAId : game.teamBId;
  if (teamId) {
    const team = teamsById[teamId];
    const isWinner =
      game.status === "final" &&
      game.scoreA != null &&
      game.scoreB != null &&
      (slot === "A" ? game.scoreA > game.scoreB : game.scoreB > game.scoreA);
    return { name: team.name, seed: team.seed, isWinner };
  }
  const feederId = slot === "A" ? game.feederGameA : game.feederGameB;
  if (feederId) {
    const feeder = gamesById[feederId];
    if (feeder?.status === "final" && feeder.scoreA != null && feeder.scoreB != null) {
      const winnerId = feeder.scoreA > feeder.scoreB ? feeder.teamAId : feeder.teamBId;
      if (winnerId) {
        const team = teamsById[winnerId];
        return { name: team.name, seed: team.seed };
      }
    }
    return { name: `Winner of ${feederId}`, isTBD: true };
  }
  return { name: "TBD", isTBD: true };
}

export function GameCard({ game, teamsById, gamesById, ref }: Props) {
  const a = teamLabel(game, "A", teamsById, gamesById);
  const b = teamLabel(game, "B", teamsById, gamesById);
  const isFinal = game.status === "final";

  return (
    <div
      ref={ref}
      className="bg-surface border border-line rounded-md overflow-hidden shadow-[0_1px_0_rgba(0,0,0,0.02)]"
      style={{ gridColumn: game.col, gridRow: `${game.row} / span 2` }}
    >
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-line bg-cream/40">
        <span className="text-[10px] font-medium uppercase tracking-widest text-muted">
          {formatDate(game.date)} · {game.time}
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-widest text-baseball-red">
          {game.field}
        </span>
      </div>
      <TeamRow label={a} score={game.scoreA} isFinal={isFinal} />
      <div className="h-px bg-line/70" />
      <TeamRow label={b} score={game.scoreB} isFinal={isFinal} />
      <div className="flex items-center justify-end px-3 py-1 border-t border-line bg-cream/30">
        <span className="text-[10px] font-semibold tracking-wider text-muted-soft">
          {game.id}
        </span>
      </div>
    </div>
  );
}

function TeamRow({
  label,
  score,
  isFinal,
}: {
  label: { name: string; seed?: number; isWinner?: boolean; isTBD?: boolean };
  score?: number;
  isFinal: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between px-3 py-2 ${
        label.isWinner ? "bg-win-bg" : ""
      }`}
    >
      <div className="flex items-center gap-2 min-w-0">
        {label.seed != null && (
          <span className="text-[10px] font-mono text-muted-soft w-4 text-right shrink-0">
            {label.seed}
          </span>
        )}
        <span
          className={`text-sm truncate ${
            label.isTBD
              ? "text-muted-soft italic"
              : label.isWinner
                ? "font-semibold text-ink"
                : "text-ink-soft"
          }`}
        >
          {label.name}
        </span>
        {label.isWinner && (
          <span className="text-baseball-red text-xs shrink-0" aria-label="winner">
            ✓
          </span>
        )}
      </div>
      {isFinal && score != null && (
        <span
          className={`text-sm font-semibold tabular-nums ${
            label.isWinner ? "text-ink" : "text-muted"
          }`}
        >
          {score}
        </span>
      )}
    </div>
  );
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
  return `${dayName} ${m}/${d}`;
}
