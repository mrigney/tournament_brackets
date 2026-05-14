import type { Game, Team, Tournament } from "./types";

export type TournamentStatus = "upcoming" | "in_progress" | "completed";

export function getTournamentStatus(tournament: Tournament): TournamentStatus {
  const allFinal = tournament.games.every((g) => g.status === "final");
  if (allFinal) return "completed";
  const anyFinal = tournament.games.some((g) => g.status === "final");
  if (anyFinal) return "in_progress";
  return "upcoming";
}

export function getChampionTeam(tournament: Tournament): Team | undefined {
  if (!tournament.championTeamId) return undefined;
  return tournament.teams.find((t) => t.id === tournament.championTeamId);
}

export type GameWithTournament = { tournament: Tournament; game: Game };

export function getGamesByDate(
  tournaments: Tournament[],
  isoDate: string,
): GameWithTournament[] {
  const matches: GameWithTournament[] = [];
  for (const tournament of tournaments) {
    for (const game of tournament.games) {
      if (game.date === isoDate) {
        matches.push({ tournament, game });
      }
    }
  }
  return matches.sort((a, b) => parseTime(a.game.time) - parseTime(b.game.time));
}

function parseTime(time: string): number {
  const match = time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return 0;
  let hour = Number(match[1]);
  const minute = Number(match[2]);
  const period = match[3].toUpperCase();
  if (period === "PM" && hour !== 12) hour += 12;
  if (period === "AM" && hour === 12) hour = 0;
  return hour * 60 + minute;
}

export function getTodayISO(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getGameLabel(
  game: Game,
  teamsById: Record<string, Team>,
  gamesById: Record<string, Game>,
): { teamA: string; teamB: string } {
  return {
    teamA: resolveTeamLabel(game, "A", teamsById, gamesById),
    teamB: resolveTeamLabel(game, "B", teamsById, gamesById),
  };
}

function resolveTeamLabel(
  game: Game,
  slot: "A" | "B",
  teamsById: Record<string, Team>,
  gamesById: Record<string, Game>,
): string {
  const teamId = slot === "A" ? game.teamAId : game.teamBId;
  if (teamId) return teamsById[teamId]?.name ?? "TBD";
  const feederId = slot === "A" ? game.feederGameA : game.feederGameB;
  if (feederId) {
    const feeder = gamesById[feederId];
    if (
      feeder?.status === "final" &&
      feeder.scoreA != null &&
      feeder.scoreB != null
    ) {
      const winnerId =
        feeder.scoreA > feeder.scoreB ? feeder.teamAId : feeder.teamBId;
      if (winnerId) return teamsById[winnerId]?.name ?? "TBD";
    }
    return `Winner of ${feederId}`;
  }
  return "TBD";
}

export function formatDateRange(start: string, end: string): string {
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

export function formatLongDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}
