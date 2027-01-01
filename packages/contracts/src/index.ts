export type TrackId = string & { readonly __brand: "TrackId" };

export interface Track {
  readonly id: TrackId;
  readonly title: string;
  readonly artist: string;
  readonly durationSeconds: number | null;
  readonly artworkUrl: string | null;
  readonly source: "youtube" | "local";
}

export type AppErrorCode =
  | "INVALID_INPUT"
  | "NOT_FOUND"
  | "PROVIDER_UNAVAILABLE"
  | "RATE_LIMITED"
  | "INTERNAL";

export interface AppError {
  readonly code: AppErrorCode;
  readonly message: string;
  readonly retryable: boolean;
}

export function createTrack(input: {
  id: string;
  title: string;
  artist?: string;
  durationSeconds?: number | null;
  artworkUrl?: string | null;
  source: Track["source"];
}): Track {
  const id = input.id.trim();
  const title = input.title.trim();
  if (!id || !title) throw new Error("Track id and title are required.");
  const duration = input.durationSeconds ?? null;
  if (duration !== null && (!Number.isFinite(duration) || duration < 0)) {
    throw new Error("Track duration must be a non-negative finite number.");
  }
  return Object.freeze({
    id: id as TrackId,
    title,
    artist: input.artist?.trim() ?? "",
    durationSeconds: duration,
    artworkUrl: input.artworkUrl ?? null,
    source: input.source
  });
}
