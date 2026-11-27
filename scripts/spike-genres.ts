/**
 * Week 1 test: does the Spotify Web API still return `genres` on artists
 * for a Development Mode app after the February 2026 changes?
 *
 * Uses the client-credentials flow (no user login needed).
 * Run:  pnpm spike:genres   (reads SPOTIFY_CLIENT_ID / SPOTIFY_CLIENT_SECRET from .env.local)
 */

export {}; // makes this file an ES module so top-level await type-checks

const clientId = process.env.SPOTIFY_CLIENT_ID;
const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

if (!clientId || !clientSecret) {
  console.error(
    "Missing SPOTIFY_CLIENT_ID or SPOTIFY_CLIENT_SECRET in .env.local",
  );
  process.exit(1);
}

// A spread of well-known artists across genres.
const ARTISTS: Record<string, string> = {
  "Daft Punk": "4tZwfgrHOc3mvqYlEYSvVi",
  Radiohead: "4Z8W4fKeB5YxbusRsdQVPb",
  "Taylor Swift": "06HL4z0CvFAxyc27GB4j2P",
  "Kendrick Lamar": "2YZyLoL8N0Wb9xBt1NhZWg",
};

async function getAppToken(): Promise<string> {
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "client_credentials" }),
  });
  if (!res.ok) {
    throw new Error(`Token request failed: ${res.status} ${await res.text()}`);
  }
  const json = (await res.json()) as { access_token: string };
  return json.access_token;
}

const token = await getAppToken();
let withGenres = 0;

for (const [name, id] of Object.entries(ARTISTS)) {
  const res = await fetch(`https://api.spotify.com/v1/artists/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    console.log(`${name}: HTTP ${res.status} ${await res.text()}`);
    continue;
  }
  const artist = (await res.json()) as { genres?: string[] };
  const hasField = Array.isArray(artist.genres);
  if (hasField && artist.genres?.length) withGenres++;
  console.log(
    `${name}: ${hasField ? `genres = [${artist.genres?.join(", ")}]` : "no `genres` field"}`,
  );
  console.log(
    `  rate-limit headers: retry-after=${res.headers.get("retry-after") ?? "-"}`,
  );
}

console.log(
  withGenres > 0
    ? `\nRESULT: genres available (${withGenres}/${Object.keys(ARTISTS).length} artists). Plan Q12 option (b) is viable.`
    : "\nRESULT: no genres returned. Fall back to Q12 option (a): drop genre enrichment.",
);
