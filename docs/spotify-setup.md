# Spotify app setup

You need a **Spotify Premium** account to own a Development Mode app.

1. Go to <https://developer.spotify.com/dashboard> and log in.
2. **Create app**:
   - App name: `Playpulse`. Don't use "Spotify" or anything that looks like it.
   - Description: "Personal listening-behaviour analytics."
   - Redirect URIs, one per line:
     - `http://127.0.0.1:3000/api/auth/callback/spotify`
     - later: `https://<your-vercel-domain>/api/auth/callback/spotify`
   - APIs used: **Web API**
3. Open **Settings** and copy the **Client ID**. Click "View client secret" to copy the secret.
4. In the project folder, copy `.env.example` to `.env.local` and paste both values.
5. Run the genre test with `pnpm spike:genres` and note the RESULT line in issue "Genre test".
6. **User Management:** add up to 4 friends by their name and the email address of their Spotify account. They don't need Premium. Anyone not on this list gets an error from Spotify when they sign in.

> Always open the dev server at `http://127.0.0.1:3000`, not `localhost`. Spotify rejects `localhost` redirects.

The callback path above matches what Better Auth uses. Confirm it when we add authentication in week 3.
