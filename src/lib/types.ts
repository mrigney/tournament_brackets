export type Team = {
  id: string;
  name: string;
  seed: number;
  wins: number;
  losses: number;
};

export type GameStatus = "scheduled" | "final";

export type Game = {
  id: string;
  round: number;
  row: number;
  col: number;
  teamAId?: string;
  teamBId?: string;
  feederGameA?: string;
  feederGameB?: string;
  scoreA?: number;
  scoreB?: number;
  status: GameStatus;
  date: string;
  time: string;
  field: string;
};

export type Tournament = {
  id: string;
  slug: string;
  division: string;
  parkName: string;
  startDate: string;
  endDate: string;
  format: "single_elim" | "double_elim";
  teams: Team[];
  games: Game[];
  championTeamId?: string;
};
