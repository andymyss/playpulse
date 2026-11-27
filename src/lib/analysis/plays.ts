/**
 * Core play-classification rules, shared by guest mode (browser) and
 * signed-in mode (server). Everything in `src/lib/analysis` must stay pure:
 * no I/O, no Date.now(), no framework imports.
 */

/** Spotify's own definition of a "stream": at least 30 seconds played. */
export const STREAM_THRESHOLD_MS = 30_000;

export type PlayKind = "stream" | "skip";

export function classifyPlay(msPlayed: number): PlayKind {
  if (!Number.isFinite(msPlayed) || msPlayed < 0) {
    throw new RangeError(
      `msPlayed must be a non-negative number, got ${msPlayed}`,
    );
  }
  return msPlayed >= STREAM_THRESHOLD_MS ? "stream" : "skip";
}

/**
 * Key used to de-duplicate plays that arrive from both the data export and
 * API polling. Timestamps are normalised to whole seconds in UTC because the
 * two sources format them differently.
 */
export function playKey(playedAt: Date | string, trackUri: string): string {
  const date = typeof playedAt === "string" ? new Date(playedAt) : playedAt;
  if (Number.isNaN(date.getTime())) {
    throw new RangeError(`Invalid playedAt timestamp: ${String(playedAt)}`);
  }
  const seconds = Math.floor(date.getTime() / 1000);
  return `${seconds}|${trackUri}`;
}
