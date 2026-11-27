export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-6 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Playpulse</h1>
      <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
        See the rhythm of your listening: your top tracks and artists, when you
        listen, and how your taste changes over the years.
      </p>
      <p className="text-sm text-zinc-500">
        Work in progress. Guest mode (analyse your Spotify data export in the
        browser) is coming next.
      </p>
    </main>
  );
}
