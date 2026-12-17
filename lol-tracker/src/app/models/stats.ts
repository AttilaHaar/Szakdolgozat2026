import { Match } from "./match";

export const MIN_GAMES = 1;
const LIMIT = 10;
const REC_LIMIT = 3;

export interface Summary {
    name: string;
    wins: number;
    games: number;
    rate: number;
}

export function summary(matches: Match[], key: (m: Match) => string): Summary[] {
  const groups = new Map<string, { wins: number; games: number }>();

  for (const m of matches) {
    const k = key(m);
    const entry = groups.get(k) ?? { wins: 0, games: 0 };
    entry.games++;
    if (m.win) {
      entry.wins++;
    }
    groups.set(k, entry);
  }

  return [...groups].map(([name, { wins, games }]) => ({ name, wins, games, rate: wins / games, }));
}

export function best(items: Summary[], limit = LIMIT): Summary[] {
  return items
    .filter((s) => s.games >= MIN_GAMES)
    .sort((a, b) => b.rate - a.rate || b.games - a.games)
    .slice(0, limit);
}

export function worst(items: Summary[], limit = LIMIT): Summary[] {
  return items
    .filter((s) => s.games >= MIN_GAMES && s.rate < 0.5)
    .sort((a, b) => (b.games - b.wins) - (a.games - a.wins) || a.rate - b.rate)
    .slice(0, limit);
}

export function recommend(matches: Match[], enemy: string, limit = REC_LIMIT): Summary[] {
  const against = matches.filter((m) => m.enemy === enemy);
  const candidates = summary(against, (m) => m.champion).filter((s) => s.rate >= 0.5);
  return best(candidates, limit);
}