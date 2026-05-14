"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { Tournament } from "@/lib/types";
import { ChampionCard } from "./ChampionCard";
import { GameCard } from "./GameCard";

const CHAMPION_REF_KEY = "__champion__";

type Props = { tournament: Tournament };

type PathSpec = { id: string; d: string };

const ROUND_LABELS = ["Round 1", "Quarterfinals", "Semifinals", "Final"];

export function Bracket({ tournament }: Props) {
  const { games, teams } = tournament;
  const teamsById = Object.fromEntries(teams.map((t) => [t.id, t]));
  const gamesById = Object.fromEntries(games.map((g) => [g.id, g]));

  const totalCols = Math.max(...games.map((g) => g.col));
  const totalRows = Math.max(...games.map((g) => g.row + 1));
  const finalGame = games.reduce((max, g) => (g.col > max.col ? g : max), games[0]);
  const championCol = totalCols + 1;
  const renderCols = championCol;

  const roundLabels = inferRoundLabels(totalCols);

  const overlayRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [paths, setPaths] = useState<PathSpec[]>([]);
  const [overlaySize, setOverlaySize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const recompute = () => {
      const overlay = overlayRef.current;
      if (!overlay) return;
      const oRect = overlay.getBoundingClientRect();
      setOverlaySize({ w: oRect.width, h: oRect.height });

      const newPaths: PathSpec[] = [];
      for (const game of games) {
        const card = cardRefs.current[game.id];
        if (!card) continue;
        const cardRect = card.getBoundingClientRect();

        const feeders: string[] = [];
        if (game.feederGameA) feeders.push(game.feederGameA);
        if (game.feederGameB) feeders.push(game.feederGameB);

        for (const feederId of feeders) {
          const feeder = cardRefs.current[feederId];
          if (!feeder) continue;
          const fRect = feeder.getBoundingClientRect();

          const x1 = fRect.right - oRect.left;
          const y1 = fRect.top + fRect.height / 2 - oRect.top;
          const x2 = cardRect.left - oRect.left;
          const y2 = cardRect.top + cardRect.height / 2 - oRect.top;

          const elbowX = x2 - 16;
          const d = `M ${x1} ${y1} L ${elbowX} ${y1} L ${elbowX} ${y2} L ${x2} ${y2}`;
          newPaths.push({ id: `${feederId}->${game.id}`, d });
        }
      }

      const championEl = cardRefs.current[CHAMPION_REF_KEY];
      const finalEl = cardRefs.current[finalGame.id];
      if (championEl && finalEl) {
        const fRect = finalEl.getBoundingClientRect();
        const cRect = championEl.getBoundingClientRect();
        const x1 = fRect.right - oRect.left;
        const y1 = fRect.top + fRect.height / 2 - oRect.top;
        const x2 = cRect.left - oRect.left;
        const y2 = cRect.top + cRect.height / 2 - oRect.top;
        const elbowX = x2 - 16;
        const d = `M ${x1} ${y1} L ${elbowX} ${y1} L ${elbowX} ${y2} L ${x2} ${y2}`;
        newPaths.push({ id: `${finalGame.id}->champion`, d });
      }

      setPaths(newPaths);
    };

    recompute();
    const observer = new ResizeObserver(recompute);
    if (overlayRef.current) observer.observe(overlayRef.current);
    window.addEventListener("resize", recompute);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", recompute);
    };
  }, [games]);

  return (
    <div className="overflow-x-auto -mx-6 px-6 pb-4">
      <div className="min-w-[1024px]">
        <div
          className="grid gap-x-8 mb-3"
          style={{ gridTemplateColumns: `repeat(${renderCols}, minmax(180px, 1fr))` }}
        >
          {Array.from({ length: renderCols }).map((_, i) => (
            <div
              key={i}
              className="text-[10px] font-semibold uppercase tracking-widest text-muted"
            >
              {roundLabels[i] ?? ""}
            </div>
          ))}
        </div>
        <div ref={overlayRef} className="relative">
          <svg
            className="absolute inset-0 pointer-events-none"
            width={overlaySize.w || "100%"}
            height={overlaySize.h || "100%"}
            aria-hidden="true"
          >
            {paths.map((p) => (
              <path
                key={p.id}
                d={p.d}
                stroke="var(--color-line-strong)"
                strokeWidth="1.5"
                fill="none"
              />
            ))}
          </svg>
          <div
            className="relative grid gap-x-8 gap-y-3"
            style={{
              gridTemplateColumns: `repeat(${renderCols}, minmax(180px, 1fr))`,
              gridTemplateRows: `repeat(${totalRows}, minmax(28px, auto))`,
            }}
          >
            {games.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                teamsById={teamsById}
                gamesById={gamesById}
                ref={(el) => {
                  cardRefs.current[game.id] = el;
                }}
              />
            ))}
            <ChampionCard
              tournament={tournament}
              teamsById={teamsById}
              col={championCol}
              row={finalGame.row}
              ref={(el) => {
                cardRefs.current[CHAMPION_REF_KEY] = el;
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function inferRoundLabels(totalCols: number): string[] {
  if (totalCols >= 4) {
    return ["Round 1", "Quarterfinals", "Semifinals", "Final"].slice(0, totalCols);
  }
  return ROUND_LABELS.slice(-totalCols);
}
