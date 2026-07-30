/**
 * ============================================================================
 * GAME LOGIC — state machine, scoring, and localStorage persistence
 * ============================================================================
 * This module has no knowledge of the DOM. It reads MATCHES from
 * match-data.js and exposes a small API that ui.js calls into. Keeping
 * this pure makes the scoring rules easy to reason about and unit-testable
 * in isolation.
 * ============================================================================
 */

const WCGame = (() => {
  const LS_KEYS = {
    highScore: "wc26_high_score",
    gamesPlayed: "wc26_games_played",
    leaderboard: "wc26_leaderboard",
    activeGame: "wc26_active_game",
  };

  const MODES = {
    full: { id: "full", label: "Full Tournament", filter: () => true },
    group: { id: "group", label: "Group Stage Only", filter: (m) => m.stage.startsWith("Group") },
    knockout: { id: "knockout", label: "Knockout Stage Only", filter: (m) => !m.stage.startsWith("Group") },
  };

  // ---- storage helpers, all fail-soft (private/blocked storage shouldn't crash the app) ----
  function readLS(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  }
  function writeLS(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }
  function removeLS(key) {
    try {
      localStorage.removeItem(key);
    } catch {}
  }

  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pointsForCorrectPick(streak) {
    // Base 10 points, +2 per match already in the streak, so the reward
    // for a long unbroken run accelerates rather than staying flat.
    return 10 + streak * 2;
  }

  /** Fresh game state for a given mode id ("full" | "group" | "knockout"). */
  function createGame(modeId = "full") {
    const mode = MODES[modeId] || MODES.full;
    const pool = window.MATCHES.filter(mode.filter);
    return {
      modeId: mode.id,
      sequence: shuffle(pool).map((m) => m.id),
      index: 0,
      score: 0,
      streak: 0,
      bestStreak: 0,
      correctCount: 0,
      isOver: false,
      startedAt: Date.now(),
    };
  }

  function currentMatch(state) {
    const id = state.sequence[state.index];
    return window.MATCHES.find((m) => m.id === id) || null;
  }

  function totalMatches(state) {
    return state.sequence.length;
  }

  /**
   * "A" | "B" pick vs the real result. Draws only occur in the group stage,
   * and the UI only ever offers "Team A" or "Team B" as choices — there is
   * no way to pick "Draw." So when the real match was a draw, either pick
   * counts as correct: the player couldn't have predicted a draw even if
   * they wanted to, and it would be unfair to auto-fail them for it.
   */
  function isPickCorrect(match, pick) {
    if (match.winner === "D") return true;
    return pick === match.winner;
  }

  /**
   * Apply a pick to the state, returning a NEW state object plus a result
   * summary for the UI to render. Does not mutate the input state.
   */
  function applyPick(state, pick) {
    const match = currentMatch(state);
    const correct = isPickCorrect(match, pick);
    const next = { ...state };

    if (correct) {
      const gained = pointsForCorrectPick(state.streak);
      next.score = state.score + gained;
      next.streak = state.streak + 1;
      next.bestStreak = Math.max(state.bestStreak, next.streak);
      next.correctCount = state.correctCount + 1;
      next.index = state.index + 1;
      next.isOver = next.index >= totalMatches(state);
      return { state: next, correct, match, pointsGained: gained, gameOver: next.isOver };
    }

    next.streak = 0;
    next.isOver = true;
    return { state: next, correct, match, pointsGained: 0, gameOver: true };
  }

  // ---- persistence-facing API ----
  function getHighScore() {
    return readLS(LS_KEYS.highScore, 0);
  }
  function maybeSetHighScore(score) {
    const prev = getHighScore();
    if (score > prev) {
      writeLS(LS_KEYS.highScore, score);
      return true;
    }
    return false;
  }
  function getGamesPlayed() {
    return readLS(LS_KEYS.gamesPlayed, 0);
  }
  function incrementGamesPlayed() {
    writeLS(LS_KEYS.gamesPlayed, getGamesPlayed() + 1);
  }
  function getLeaderboard() {
    return readLS(LS_KEYS.leaderboard, []);
  }
  function addLeaderboardEntry({ name, score, modeId }) {
    const entries = getLeaderboard();
    entries.push({
      name: (name || "Anonymous").slice(0, 24),
      score,
      modeId,
      date: new Date().toISOString(),
    });
    entries.sort((a, b) => b.score - a.score);
    writeLS(LS_KEYS.leaderboard, entries.slice(0, 10));
  }
  function saveActiveGame(state) {
    writeLS(LS_KEYS.activeGame, state);
  }
  function loadActiveGame() {
    const state = readLS(LS_KEYS.activeGame, null);
    if (!state || state.isOver) return null;
    // Defend against a stale save referencing a dataset that has since changed.
    if (!Array.isArray(state.sequence) || !state.sequence.length) return null;
    return state;
  }
  function clearActiveGame() {
    removeLS(LS_KEYS.activeGame);
  }

  return {
    MODES,
    createGame,
    currentMatch,
    totalMatches,
    applyPick,
    pointsForCorrectPick,
    getHighScore,
    maybeSetHighScore,
    getGamesPlayed,
    incrementGamesPlayed,
    getLeaderboard,
    addLeaderboardEntry,
    saveActiveGame,
    loadActiveGame,
    clearActiveGame,
  };
})();

if (typeof window !== "undefined") {
  window.WCGame = WCGame;
}
