import { fallbackData } from "../data/fallbackData";
import type { TournamentData } from "../types";

export async function loadTournamentData(): Promise<TournamentData> {
  try {
    const response = await fetch("/api/worldcup", {
      headers: { Accept: "application/json" }
    });

    if (!response.ok) {
      throw new Error(`Live data unavailable: ${response.status}`);
    }

    const data = (await response.json()) as TournamentData;
    if (!data.teams?.length || !data.matches?.length || !data.standings?.length) {
      throw new Error("Live data payload is incomplete");
    }

    return {
      ...data,
      sourceLabel: data.sourceLabel || "Live tournament feed"
    };
  } catch {
    return fallbackData;
  }
}
