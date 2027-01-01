import { describe, expect, it } from "vitest";
import { createTrack } from "./index.js";

describe("createTrack", () => {
  it("normalises valid track metadata", () => {
    expect(createTrack({ id: " yt-1 ", title: " Song ", source: "youtube" })).toMatchObject({
      id: "yt-1", title: "Song", artist: "", source: "youtube"
    });
  });
  it("rejects missing identifiers and invalid duration", () => {
    expect(() => createTrack({ id: "", title: "Song", source: "local" })).toThrow();
    expect(() => createTrack({ id: "1", title: "Song", durationSeconds: -1, source: "local" })).toThrow();
  });
});
