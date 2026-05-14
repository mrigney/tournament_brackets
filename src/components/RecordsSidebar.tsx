import type { Tournament } from "@/lib/types";

type Props = { tournament: Tournament };

export function RecordsSidebar({ tournament }: Props) {
  const teams = [...tournament.teams].sort((a, b) => a.seed - b.seed);
  return (
    <aside className="bg-surface border border-line rounded-md p-5">
      <h2 className="text-[10px] font-semibold uppercase tracking-widest text-muted mb-3">
        Regular Season Records
      </h2>
      <ol className="space-y-1.5">
        {teams.map((team) => (
          <li key={team.id} className="flex items-baseline gap-3 text-sm">
            <span className="font-mono text-xs text-muted-soft w-5 text-right tabular-nums">
              {team.seed}
            </span>
            <span className="flex-1 truncate text-ink-soft">{team.name}</span>
            <span className="font-mono text-xs text-muted tabular-nums">
              {team.wins}–{team.losses}
            </span>
          </li>
        ))}
      </ol>
    </aside>
  );
}
