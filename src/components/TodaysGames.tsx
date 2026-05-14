import Link from "next/link";
import type { Game, Tournament } from "@/lib/types";

type Props = { tournaments: Tournament[]; today: string };

type Row = { tournament: Tournament; game: Game };

export function TodaysGames({ tournaments, today }: Props) {
  const rows: Row[] = [];
  for (const tournament of tournaments) {
    for (const game of tournament.games) {
      if (game.date === today) rows.push({ tournament, game });
    }
  }
  rows.sort((a, b) => toMinutes(a.game.time) - toMinutes(b.game.time));

  return (
    <aside className="bg-surface border border-line rounded-md p-5 self-start">
      <h2 className="text-[10px] font-semibold uppercase tracking-widest text-muted mb-3">
        Today’s Games
      </h2>
      {rows.length === 0 ? (
        <p className="text-sm text-muted-soft italic">
          No games scheduled today.
        </p>
      ) : (
        <ul className="space-y-3">
          {rows.map(({ tournament, game }) => (
            <li
              key={`${tournament.id}-${game.id}`}
              className="border-b border-line/60 last:border-0 pb-3 last:pb-0"
            >
              <Link href={`/t/${tournament.slug}`} className="block group">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-medium text-ink-soft group-hover:text-baseball-red transition-colors truncate">
                    {tournament.division}
                  </span>
                  <span className="text-[10px] font-semibold tracking-wider text-baseball-red shrink-0">
                    {game.field}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-2 mt-0.5">
                  <span className="text-sm tabular-nums text-muted">
                    {game.time}
                  </span>
                  <span className="text-[10px] font-medium tracking-wider text-muted-soft">
                    {game.id}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

function toMinutes(time: string): number {
  const match = time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return 0;
  let h = Number(match[1]) % 12;
  const m = Number(match[2]);
  if (match[3].toUpperCase() === "PM") h += 12;
  return h * 60 + m;
}
