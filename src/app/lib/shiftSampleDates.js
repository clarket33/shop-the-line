// The sample data in ./sampledata is a saved snapshot of The Odds API, so its
// games are all in the past. In development, move every game forward by the
// same amount so the earliest one starts `leadMinutes` from now. Order and
// spacing between games are kept. Returns new objects; the imports are untouched.
export function shiftSampleDates(games, now = new Date(), leadMinutes = 60) {
  if (!Array.isArray(games) || games.length === 0) return [];

  const times = games.map((game) => new Date(game.commence_time).getTime()).filter((t) => !isNaN(t));
  if (times.length === 0) return games;

  const offset = now.getTime() + leadMinutes * 60 * 1000 - Math.min(...times);

  return games.map((game) => {
    const start = new Date(game.commence_time).getTime();
    if (isNaN(start)) return game;
    return { ...game, commence_time: new Date(start + offset).toISOString().substring(0, 19) + 'Z' };
  });
}
