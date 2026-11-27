import { describe, expect, it } from "vitest";
import { classifyPlay, playKey, STREAM_THRESHOLD_MS } from "./plays";

describe("classifyPlay", () => {
  it("counts plays at or above the threshold as streams", () => {
    expect(classifyPlay(STREAM_THRESHOLD_MS)).toBe("stream");
    expect(classifyPlay(240_000)).toBe("stream");
  });

  it("counts shorter plays as skips", () => {
    expect(classifyPlay(0)).toBe("skip");
    expect(classifyPlay(STREAM_THRESHOLD_MS - 1)).toBe("skip");
  });

  it("rejects invalid durations", () => {
    expect(() => classifyPlay(-1)).toThrow(RangeError);
    expect(() => classifyPlay(Number.NaN)).toThrow(RangeError);
  });
});

describe("playKey", () => {
  const uri = "spotify:track:4uLU6hMCjMI75M1A2tKUQC";

  it("matches the export format and the API format for the same play", () => {
    const fromExport = playKey("2024-03-01T18:22:05Z", uri);
    const fromApi = playKey("2024-03-01T18:22:05.123Z", uri);
    expect(fromExport).toBe(fromApi);
  });

  it("differs for different tracks at the same time", () => {
    const t = "2024-03-01T18:22:05Z";
    expect(playKey(t, uri)).not.toBe(playKey(t, "spotify:track:other"));
  });

  it("rejects invalid timestamps", () => {
    expect(() => playKey("not a date", uri)).toThrow(RangeError);
  });
});
