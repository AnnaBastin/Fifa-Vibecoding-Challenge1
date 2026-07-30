/**
 * ============================================================================
 * UI — rendering and event wiring
 * ============================================================================
 * Owns every DOM read/write in the app. Delegates all game rules to WCGame
 * (game-logic.js) and all sound to WCAudio (audio.js). This file never
 * computes scores or persists data directly — it asks WCGame to do that
 * and renders whatever comes back.
 * ============================================================================
 */

(function () {
  "use strict";

  // ---------------------------------------------------------------- guards
  if (!window.MATCHES || !Array.isArray(window.MATCHES) || window.MATCHES.length === 0) {
    renderFatalDataError();
    return;
  }
  if (!window.WCGame) {
    renderFatalDataError();
    return;
  }

  function renderFatalDataError() {
    document.body.innerHTML = "";
    const wrap = document.createElement("div");
    wrap.style.cssText =
      "min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#0b0b0c;";
    wrap.innerHTML = `
      <div class="data-error" style="font-family:sans-serif;">
        <h2 style="color:#e1261c;">Match data failed to load</h2>
        <p style="color:#c8c6c0;">
          This page couldn't read the tournament data file. Check that
          <code>js/match-data.js</code> is present and loaded before
          <code>js/ui.js</code>, then refresh the page.
        </p>
      </div>`;
    document.body.appendChild(wrap);
  }

  // ---------------------------------------------------------------- state
  let currentMode = "full";
  let gameState = null;
  let pendingHighScore = 0;

  // ---------------------------------------------------------------- els
  const el = (id) => document.getElementById(id);

  const screens = {
    start: el("screen-start"),
    game: el("screen-game"),
    gameover: el("screen-gameover"),
  };

  function showScreen(name) {
    Object.values(screens).forEach((s) => s.classList.remove("active"));
    screens[name].classList.add("active");
    // Move focus to the screen heading for keyboard/screen-reader users.
    const heading = screens[name].querySelector("h1, h2");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
  }

  function flagUrl(iso) {
    return `https://flagcdn.com/w160/${iso}.png`;
  }

  // ---------------------------------------------------------------- start screen
  function renderModeOptions() {
    const container = el("mode-options");
    container.innerHTML = "";
    Object.values(window.WCGame.MODES).forEach((mode) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mode-btn";
      btn.textContent = mode.label;
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(mode.id === currentMode));
      btn.setAttribute("aria-pressed", String(mode.id === currentMode));
      btn.addEventListener("click", () => {
        currentMode = mode.id;
        renderModeOptions();
      });
      container.appendChild(btn);
    });
  }

  function renderStartStats() {
    el("stat-high-score").textContent = window.WCGame.getHighScore();
    el("stat-games-played").textContent = window.WCGame.getGamesPlayed();
    el("stat-total-matches").textContent = window.MATCHES.length;

    const saved = window.WCGame.loadActiveGame();
    el("btn-continue").hidden = !saved;

    renderLeaderboard();
  }

  function renderLeaderboard() {
    const list = window.WCGame.getLeaderboard();
    const host = el("leaderboard-list");
    if (!list.length) {
      host.innerHTML = `<p class="lb-empty">No games played yet — be the first on the board.</p>`;
      return;
    }
    const modeLabel = (id) => (window.WCGame.MODES[id] ? window.WCGame.MODES[id].label : "Full Tournament");
    host.innerHTML = list
      .slice(0, 5)
      .map((entry, i) => {
        const date = new Date(entry.date);
        const dateStr = isNaN(date) ? "" : date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
        return `
        <div class="lb-row">
          <span class="lb-rank">${i + 1}</span>
          <span class="lb-name">${escapeHtml(entry.name)}<br /><span class="lb-mode">${modeLabel(entry.modeId)} · ${dateStr}</span></span>
          <span></span>
          <span class="lb-score">${entry.score}</span>
        </div>`;
      })
      .join("");
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  // ---------------------------------------------------------------- game screen
  function startNewGame() {
    window.WCAudio.unlock();
    gameState = window.WCGame.createGame(currentMode);
    window.WCGame.saveActiveGame(gameState);
    showScreen("game");
    renderMatch();
  }

  function continueGame() {
    window.WCAudio.unlock();
    const saved = window.WCGame.loadActiveGame();
    if (!saved) {
      startNewGame();
      return;
    }
    gameState = saved;
    currentMode = saved.modeId;
    showScreen("game");
    renderMatch();
  }

  function renderMatch() {
    const match = window.WCGame.currentMatch(gameState);
    const total = window.WCGame.totalMatches(gameState);

    el("game-score").textContent = gameState.score;
    el("game-streak").textContent = gameState.streak;
    el("game-progress").textContent = `${gameState.index + 1} / ${total}`;

    const pct = Math.round((gameState.index / total) * 100);
    el("progress-fill").style.width = pct + "%";
    el("progress-track").setAttribute("aria-valuenow", String(pct));

    el("match-stage").textContent = match.stage;
    el("match-date").textContent = match.date;
    el("match-venue").textContent = match.venue;

    // Draws are only possible in the group stage; make that clear up front
    // rather than letting the person guess a "winner" that doesn't exist.
    el("draw-note").textContent =
      match.winner === "D"
        ? "Heads up: this one ended in a draw. Either pick is accepted as correct here."
        : "";

    renderTeamCard("a", match.teamA, match.flags.A);
    renderTeamCard("b", match.teamB, match.flags.B);

    resetCardStates();
    bindCardHandlers(match);

    window.WCGame.saveActiveGame(gameState);
  }

  function renderTeamCard(side, name, iso) {
    el(`name-${side}`).textContent = name;
    const img = el(`flag-${side}`);
    const wrap = el(`flag-wrap-${side}`);
    wrap.querySelector(".flag-fallback")?.remove();
    img.hidden = false;
    img.alt = `${name} flag`;
    img.src = flagUrl(iso);
    img.onerror = () => {
      img.hidden = true;
      const fallback = document.createElement("span");
      fallback.className = "flag-fallback";
      fallback.textContent = iso.toUpperCase();
      wrap.appendChild(fallback);
    };
  }

  function resetCardStates() {
    ["a", "b"].forEach((side) => {
      const card = el(`card-${side}`);
      card.className = "team-card";
      card.setAttribute("aria-pressed", "false");
      card.disabled = false;
    });
  }

  let pickHandlerA, pickHandlerB;
  function bindCardHandlers(match) {
    const cardA = el("card-a");
    const cardB = el("card-b");
    cardA.removeEventListener("click", pickHandlerA);
    cardB.removeEventListener("click", pickHandlerB);
    pickHandlerA = () => handlePick("A", match);
    pickHandlerB = () => handlePick("B", match);
    cardA.addEventListener("click", pickHandlerA, { once: true });
    cardB.addEventListener("click", pickHandlerB, { once: true });
  }

  function handlePick(pick, match) {
    window.WCAudio.click();
    const cardA = el("card-a");
    const cardB = el("card-b");
    cardA.disabled = true;
    cardB.disabled = true;

    const result = window.WCGame.applyPick(gameState, pick);
    const pickedCard = pick === "A" ? cardA : cardB;
    const otherCard = pick === "A" ? cardB : cardA;

    pickedCard.setAttribute("aria-pressed", "true");

    if (result.correct) {
      pickedCard.classList.add("is-correct");
      otherCard.classList.add("is-disabled");
      window.WCAudio.correct(gameState.streak);
    } else {
      pickedCard.classList.add("is-wrong");
      otherCard.classList.add("is-disabled");
      if (match.winner !== "D") {
        const winningCard = match.winner === "A" ? cardA : cardB;
        winningCard.classList.add("is-reveal-winner");
      }
      window.WCAudio.wrong();
    }

    gameState = result.state;

    setTimeout(() => showResultOverlay(result), 420);
  }

  // ---------------------------------------------------------------- result overlay
  function showResultOverlay(result) {
    const overlay = el("result-overlay");
    const card = el("result-card");
    const badge = el("result-badge");
    const score = el("result-score");
    const msg = el("result-msg");
    const nextBtn = el("result-next-btn");

    card.className = "result-card " + (result.correct ? "correct" : "wrong");
    badge.textContent = result.correct ? "Correct" : match_winner_label(result.match);
    score.textContent = `${result.match.teamA} ${result.match.scoreA} – ${result.match.scoreB} ${result.match.teamB}${
      result.match.note ? "  (" + result.match.note + ")" : ""
    }`;

    if (result.correct) {
      const drawNote = result.match.winner === "D" ? " This one was a draw — either pick counted." : "";
      msg.textContent = `+${result.pointsGained} points · Streak now ${gameState.streak}.${drawNote}`;
      nextBtn.textContent = result.gameOver ? "See Final Results →" : "Next Match →";
    } else {
      const winnerName = result.match.winner === "D" ? "Nobody — it was a draw." : result.match.winner === "A" ? result.match.teamA : result.match.teamB;
      msg.textContent =
        result.match.winner === "D"
          ? "This one was a draw, not a win for either side. Run over."
          : `${winnerName} won this match. Your run ends here.`;
      nextBtn.textContent = "See Final Results →";
    }

    overlay.classList.add("show");

    nextBtn.onclick = () => {
      overlay.classList.remove("show");
      if (result.gameOver) {
        endGame();
      } else {
        setTimeout(renderMatch, 180);
      }
    };
  }

  function match_winner_label(match) {
    return match.winner === "D" ? "Draw" : "Wrong";
  }

  // ---------------------------------------------------------------- game over
  function endGame() {
    window.WCGame.clearActiveGame();
    window.WCGame.incrementGamesPlayed();
    const isNewHigh = window.WCGame.maybeSetHighScore(gameState.score);
    pendingHighScore = gameState.score;

    el("final-score").textContent = gameState.score;
    el("final-correct").textContent = gameState.correctCount;
    el("final-streak").textContent = gameState.bestStreak;

    const total = window.WCGame.totalMatches(gameState);
    const sub =
      gameState.correctCount === total
        ? `Flawless. You called all ${total} results correctly.`
        : `You correctly predicted ${gameState.correctCount} of ${total} matches before your streak broke.`;
    el("gameover-sub").textContent = sub;

    const hsFlag = el("hs-flag");
    hsFlag.classList.toggle("show", isNewHigh && gameState.score > 0);

    el("share-card").hidden = true;
    el("share-card").textContent = "";

    showScreen("gameover");
    window.WCAudio.finalWhistle();

    if (isNewHigh && gameState.score > 0) {
      window.WCAudio.fanfare();
      setTimeout(() => openNameModal(), 600);
    }
  }

  // ---------------------------------------------------------------- share
  function buildShareText() {
    const modeLabel = window.WCGame.MODES[gameState.modeId]?.label || "Full Tournament";
    return [
      `WORLD CUP 26 PREDICTOR`,
      `Mode: ${modeLabel}`,
      `Score: ${gameState.score}`,
      `Correct picks: ${gameState.correctCount}`,
      `Best streak: ${gameState.bestStreak}`,
      `Can you beat it?`,
    ].join("\n");
  }

  async function shareResult() {
    const text = buildShareText();
    const cardEl = el("share-card");
    cardEl.textContent = text;
    cardEl.hidden = false;

    if (navigator.share) {
      try {
        await navigator.share({ text, title: "World Cup 26 Predictor" });
        return;
      } catch {
        /* user cancelled or share failed — fall through to clipboard */
      }
    }
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        el("btn-share").textContent = "Copied to clipboard ✓";
        setTimeout(() => (el("btn-share").textContent = "Copy shareable result →"), 2200);
        return;
      } catch {
        /* clipboard blocked — text is still visible in the card above */
      }
    }
  }

  // ---------------------------------------------------------------- leaderboard modal
  function openNameModal() {
    el("modal-backdrop").classList.add("show");
    el("modal-input").value = "";
    el("modal-input").focus();
  }
  function closeNameModal() {
    el("modal-backdrop").classList.remove("show");
  }
  function saveLeaderboardEntry() {
    const name = el("modal-input").value.trim() || "Anonymous";
    window.WCGame.addLeaderboardEntry({ name, score: pendingHighScore, modeId: gameState.modeId });
    closeNameModal();
    renderLeaderboard();
  }

  // ---------------------------------------------------------------- mute
  function renderMuteButton() {
    const btn = el("btn-mute");
    const muted = window.WCAudio.isMuted();
    btn.textContent = muted ? "🔇" : "🔊";
    btn.setAttribute("aria-pressed", String(muted));
    btn.setAttribute("aria-label", muted ? "Unmute sound effects" : "Mute sound effects");
  }

  // ---------------------------------------------------------------- events
  el("btn-start").addEventListener("click", startNewGame);
  el("btn-continue").addEventListener("click", continueGame);
  el("btn-play-again").addEventListener("click", () => {
    renderStartStats();
    startNewGame();
  });
  el("btn-home").addEventListener("click", () => {
    renderStartStats();
    showScreen("start");
  });
  el("btn-share").addEventListener("click", shareResult);
  el("btn-mute").addEventListener("click", () => {
    window.WCAudio.toggleMuted();
    renderMuteButton();
  });
  el("modal-save-btn").addEventListener("click", saveLeaderboardEntry);
  el("modal-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") saveLeaderboardEntry();
  });
  el("modal-backdrop").addEventListener("mousedown", (e) => {
    if (e.target === e.currentTarget) closeNameModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && el("modal-backdrop").classList.contains("show")) closeNameModal();
  });

  // ---------------------------------------------------------------- init
  renderModeOptions();
  renderStartStats();
  renderMuteButton();
  showScreen("start");
})();
