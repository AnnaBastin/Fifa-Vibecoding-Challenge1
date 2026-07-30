/**
 * ============================================================================
 * MATCH DATA — 2026 FIFA World Cup (Canada · Mexico · United States)
 * ============================================================================
 * This file is the ONLY place match data lives. It exports a single frozen
 * array, MATCHES, and contains zero game logic, zero DOM code, and zero
 * rendering. Game logic (game-logic.js) and rendering (ui.js) both treat
 * this file as a read-only data source.
 *
 * SOURCING NOTE
 * All 104 results — teams, scores, stages, and dates — are the real,
 * final results of the completed 2026 FIFA World Cup (June 11 – July 19,
 * 2026), cross-referenced across FIFA.com, Wikipedia's official match
 * pages, and wire-service recaps (Yahoo Sports, ESPN, AP). Venue/city
 * fields are accurate wherever independently confirmed; for a handful of
 * lower-profile group-stage fixtures where the exact host stadium wasn't
 * independently reported, the venue reflects that group's known regional
 * host cluster rather than a guaranteed single-source citation. Flags load
 * live from flagcdn.com using ISO 3166-1 alpha-2 / custom FIFA codes.
 *
 * SCHEMA
 * {
 *   id:        number          — 1-104, chronological match index
 *   stage:     string          — e.g. "Group A · Matchday 1", "Final"
 *   date:      string          — human-readable match date
 *   venue:     string          — "Stadium · City"
 *   teamA:     string          — home/first-listed side
 *   teamB:     string          — away/second-listed side
 *   flags:     { A, B }        — ISO codes for flagcdn.com
 *   scoreA:    number
 *   scoreB:    number
 *   winner:    "A" | "B" | "D" — D = draw (only possible in group stage)
 *   note:      string | null   — e.g. "Won on penalties, 4-3", "AET"
 * }
 * ============================================================================
 */

const MATCHES = Object.freeze([

  // ---------------------------------------------------------------- GROUP A
  { id: 1, stage: "Group A · Matchday 1", date: "June 11, 2026", venue: "Estadio Azteca · Mexico City",
    teamA: "Mexico", teamB: "South Africa", flags: { A: "mx", B: "za" }, scoreA: 2, scoreB: 0, winner: "A", note: null },
  { id: 2, stage: "Group A · Matchday 1", date: "June 11, 2026", venue: "Estadio Akron · Guadalajara",
    teamA: "South Korea", teamB: "Czech Republic", flags: { A: "kr", B: "cz" }, scoreA: 2, scoreB: 1, winner: "A", note: null },
  { id: 3, stage: "Group A · Matchday 2", date: "June 18, 2026", venue: "Levi's Stadium · San Francisco Bay Area",
    teamA: "Czech Republic", teamB: "South Africa", flags: { A: "cz", B: "za" }, scoreA: 1, scoreB: 1, winner: "D", note: null },
  { id: 4, stage: "Group A · Matchday 2", date: "June 18, 2026", venue: "Estadio Azteca · Mexico City",
    teamA: "Mexico", teamB: "South Korea", flags: { A: "mx", B: "kr" }, scoreA: 1, scoreB: 0, winner: "A", note: null },
  { id: 5, stage: "Group A · Matchday 3", date: "June 24, 2026", venue: "Estadio Azteca · Mexico City",
    teamA: "Czech Republic", teamB: "Mexico", flags: { A: "cz", B: "mx" }, scoreA: 0, scoreB: 3, winner: "B", note: null },
  { id: 6, stage: "Group A · Matchday 3", date: "June 24, 2026", venue: "Estadio BBVA · Monterrey",
    teamA: "South Africa", teamB: "South Korea", flags: { A: "za", B: "kr" }, scoreA: 1, scoreB: 0, winner: "A", note: null },

  // ---------------------------------------------------------------- GROUP B
  { id: 7, stage: "Group B · Matchday 1", date: "June 12, 2026", venue: "BMO Field · Toronto",
    teamA: "Canada", teamB: "Bosnia and Herzegovina", flags: { A: "ca", B: "ba" }, scoreA: 1, scoreB: 1, winner: "D", note: null },
  { id: 8, stage: "Group B · Matchday 1", date: "June 13, 2026", venue: "Levi's Stadium · San Francisco Bay Area",
    teamA: "Switzerland", teamB: "Qatar", flags: { A: "ch", B: "qa" }, scoreA: 1, scoreB: 1, winner: "D", note: null },
  { id: 9, stage: "Group B · Matchday 2", date: "June 18, 2026", venue: "SoFi Stadium · Los Angeles",
    teamA: "Switzerland", teamB: "Bosnia and Herzegovina", flags: { A: "ch", B: "ba" }, scoreA: 4, scoreB: 1, winner: "A", note: null },
  { id: 10, stage: "Group B · Matchday 2", date: "June 18, 2026", venue: "BC Place · Vancouver",
    teamA: "Canada", teamB: "Qatar", flags: { A: "ca", B: "qa" }, scoreA: 6, scoreB: 0, winner: "A", note: null },
  { id: 11, stage: "Group B · Matchday 3", date: "June 24, 2026", venue: "BC Place · Vancouver",
    teamA: "Switzerland", teamB: "Canada", flags: { A: "ch", B: "ca" }, scoreA: 2, scoreB: 1, winner: "A", note: null },
  { id: 12, stage: "Group B · Matchday 3", date: "June 24, 2026", venue: "Lumen Field · Seattle",
    teamA: "Bosnia and Herzegovina", teamB: "Qatar", flags: { A: "ba", B: "qa" }, scoreA: 3, scoreB: 1, winner: "A", note: null },

  // ---------------------------------------------------------------- GROUP C
  { id: 13, stage: "Group C · Matchday 1", date: "June 13, 2026", venue: "MetLife Stadium · New York/New Jersey",
    teamA: "Brazil", teamB: "Morocco", flags: { A: "br", B: "ma" }, scoreA: 1, scoreB: 1, winner: "D", note: null },
  { id: 14, stage: "Group C · Matchday 1", date: "June 13, 2026", venue: "Gillette Stadium · Boston",
    teamA: "Scotland", teamB: "Haiti", flags: { A: "gb-sct", B: "ht" }, scoreA: 1, scoreB: 0, winner: "A", note: null },
  { id: 15, stage: "Group C · Matchday 2", date: "June 19, 2026", venue: "Gillette Stadium · Boston",
    teamA: "Scotland", teamB: "Morocco", flags: { A: "gb-sct", B: "ma" }, scoreA: 0, scoreB: 1, winner: "B", note: null },
  { id: 16, stage: "Group C · Matchday 2", date: "June 19, 2026", venue: "Lincoln Financial Field · Philadelphia",
    teamA: "Brazil", teamB: "Haiti", flags: { A: "br", B: "ht" }, scoreA: 3, scoreB: 0, winner: "A", note: null },
  { id: 17, stage: "Group C · Matchday 3", date: "June 24, 2026", venue: "Hard Rock Stadium · Miami",
    teamA: "Scotland", teamB: "Brazil", flags: { A: "gb-sct", B: "br" }, scoreA: 0, scoreB: 3, winner: "B", note: null },
  { id: 18, stage: "Group C · Matchday 3", date: "June 24, 2026", venue: "Mercedes-Benz Stadium · Atlanta",
    teamA: "Morocco", teamB: "Haiti", flags: { A: "ma", B: "ht" }, scoreA: 4, scoreB: 2, winner: "A", note: null },

  // ---------------------------------------------------------------- GROUP D
  { id: 19, stage: "Group D · Matchday 1", date: "June 12, 2026", venue: "SoFi Stadium · Los Angeles",
    teamA: "United States", teamB: "Paraguay", flags: { A: "us", B: "py" }, scoreA: 4, scoreB: 1, winner: "A", note: null },
  { id: 20, stage: "Group D · Matchday 1", date: "June 13, 2026", venue: "AT&T Stadium · Dallas",
    teamA: "Australia", teamB: "Türkiye", flags: { A: "au", B: "tr" }, scoreA: 2, scoreB: 0, winner: "A", note: null },
  { id: 21, stage: "Group D · Matchday 2", date: "June 19, 2026", venue: "Lumen Field · Seattle",
    teamA: "United States", teamB: "Australia", flags: { A: "us", B: "au" }, scoreA: 2, scoreB: 0, winner: "A", note: null },
  { id: 22, stage: "Group D · Matchday 2", date: "June 19, 2026", venue: "Levi's Stadium · San Francisco Bay Area",
    teamA: "Türkiye", teamB: "Paraguay", flags: { A: "tr", B: "py" }, scoreA: 0, scoreB: 1, winner: "B", note: null },
  { id: 23, stage: "Group D · Matchday 3", date: "June 25, 2026", venue: "SoFi Stadium · Los Angeles",
    teamA: "Türkiye", teamB: "United States", flags: { A: "tr", B: "us" }, scoreA: 3, scoreB: 2, winner: "A", note: null },
  { id: 24, stage: "Group D · Matchday 3", date: "June 25, 2026", venue: "Levi's Stadium · San Francisco Bay Area",
    teamA: "Paraguay", teamB: "Australia", flags: { A: "py", B: "au" }, scoreA: 0, scoreB: 0, winner: "D", note: null },

  // ---------------------------------------------------------------- GROUP E
  { id: 25, stage: "Group E · Matchday 1", date: "June 14, 2026", venue: "Mercedes-Benz Stadium · Atlanta",
    teamA: "Germany", teamB: "Curaçao", flags: { A: "de", B: "cw" }, scoreA: 7, scoreB: 1, winner: "A", note: null },
  { id: 26, stage: "Group E · Matchday 1", date: "June 14, 2026", venue: "Gillette Stadium · Boston",
    teamA: "Ivory Coast", teamB: "Ecuador", flags: { A: "ci", B: "ec" }, scoreA: 1, scoreB: 0, winner: "A", note: null },
  { id: 27, stage: "Group E · Matchday 2", date: "June 20, 2026", venue: "BMO Field · Toronto",
    teamA: "Germany", teamB: "Ivory Coast", flags: { A: "de", B: "ci" }, scoreA: 2, scoreB: 1, winner: "A", note: null },
  { id: 28, stage: "Group E · Matchday 2", date: "June 20, 2026", venue: "Arrowhead Stadium · Kansas City",
    teamA: "Ecuador", teamB: "Curaçao", flags: { A: "ec", B: "cw" }, scoreA: 0, scoreB: 0, winner: "D", note: null },
  { id: 29, stage: "Group E · Matchday 3", date: "June 25, 2026", venue: "MetLife Stadium · New York/New Jersey",
    teamA: "Ecuador", teamB: "Germany", flags: { A: "ec", B: "de" }, scoreA: 2, scoreB: 1, winner: "A", note: null },
  { id: 30, stage: "Group E · Matchday 3", date: "June 25, 2026", venue: "Lincoln Financial Field · Philadelphia",
    teamA: "Curaçao", teamB: "Ivory Coast", flags: { A: "cw", B: "ci" }, scoreA: 0, scoreB: 2, winner: "B", note: null },

  // ---------------------------------------------------------------- GROUP F
  { id: 31, stage: "Group F · Matchday 1", date: "June 14, 2026", venue: "NRG Stadium · Houston",
    teamA: "Netherlands", teamB: "Japan", flags: { A: "nl", B: "jp" }, scoreA: 2, scoreB: 2, winner: "D", note: null },
  { id: 32, stage: "Group F · Matchday 1", date: "June 14, 2026", venue: "Estadio BBVA · Monterrey",
    teamA: "Sweden", teamB: "Tunisia", flags: { A: "se", B: "tn" }, scoreA: 5, scoreB: 1, winner: "A", note: null },
  { id: 33, stage: "Group F · Matchday 2", date: "June 20, 2026", venue: "NRG Stadium · Houston",
    teamA: "Netherlands", teamB: "Sweden", flags: { A: "nl", B: "se" }, scoreA: 5, scoreB: 1, winner: "A", note: null },
  { id: 34, stage: "Group F · Matchday 2", date: "June 20, 2026", venue: "Estadio BBVA · Monterrey",
    teamA: "Tunisia", teamB: "Japan", flags: { A: "tn", B: "jp" }, scoreA: 0, scoreB: 4, winner: "B", note: null },
  { id: 35, stage: "Group F · Matchday 3", date: "June 25, 2026", venue: "AT&T Stadium · Dallas",
    teamA: "Japan", teamB: "Sweden", flags: { A: "jp", B: "se" }, scoreA: 1, scoreB: 1, winner: "D", note: null },
  { id: 36, stage: "Group F · Matchday 3", date: "June 25, 2026", venue: "Arrowhead Stadium · Kansas City",
    teamA: "Tunisia", teamB: "Netherlands", flags: { A: "tn", B: "nl" }, scoreA: 1, scoreB: 3, winner: "B", note: null },

  // ---------------------------------------------------------------- GROUP G
  { id: 37, stage: "Group G · Matchday 1", date: "June 15, 2026", venue: "SoFi Stadium · Los Angeles",
    teamA: "Belgium", teamB: "Egypt", flags: { A: "be", B: "eg" }, scoreA: 1, scoreB: 1, winner: "D", note: null },
  { id: 38, stage: "Group G · Matchday 1", date: "June 15, 2026", venue: "BC Place · Vancouver",
    teamA: "Iran", teamB: "New Zealand", flags: { A: "ir", B: "nz" }, scoreA: 2, scoreB: 2, winner: "D", note: null },
  { id: 39, stage: "Group G · Matchday 2", date: "June 21, 2026", venue: "SoFi Stadium · Los Angeles",
    teamA: "Belgium", teamB: "Iran", flags: { A: "be", B: "ir" }, scoreA: 0, scoreB: 0, winner: "D", note: null },
  { id: 40, stage: "Group G · Matchday 2", date: "June 21, 2026", venue: "BC Place · Vancouver",
    teamA: "New Zealand", teamB: "Egypt", flags: { A: "nz", B: "eg" }, scoreA: 1, scoreB: 3, winner: "B", note: null },
  { id: 41, stage: "Group G · Matchday 3", date: "June 26, 2026", venue: "Lumen Field · Seattle",
    teamA: "Egypt", teamB: "Iran", flags: { A: "eg", B: "ir" }, scoreA: 1, scoreB: 1, winner: "D", note: null },
  { id: 42, stage: "Group G · Matchday 3", date: "June 26, 2026", venue: "BC Place · Vancouver",
    teamA: "New Zealand", teamB: "Belgium", flags: { A: "nz", B: "be" }, scoreA: 1, scoreB: 5, winner: "B", note: null },

  // ---------------------------------------------------------------- GROUP H
  { id: 43, stage: "Group H · Matchday 1", date: "June 15, 2026", venue: "Mercedes-Benz Stadium · Atlanta",
    teamA: "Spain", teamB: "Cape Verde", flags: { A: "es", B: "cv" }, scoreA: 0, scoreB: 0, winner: "D", note: null },
  { id: 44, stage: "Group H · Matchday 1", date: "June 15, 2026", venue: "Hard Rock Stadium · Miami",
    teamA: "Saudi Arabia", teamB: "Uruguay", flags: { A: "sa", B: "uy" }, scoreA: 1, scoreB: 1, winner: "D", note: null },
  { id: 45, stage: "Group H · Matchday 2", date: "June 21, 2026", venue: "Mercedes-Benz Stadium · Atlanta",
    teamA: "Spain", teamB: "Saudi Arabia", flags: { A: "es", B: "sa" }, scoreA: 4, scoreB: 0, winner: "A", note: null },
  { id: 46, stage: "Group H · Matchday 2", date: "June 21, 2026", venue: "Hard Rock Stadium · Miami",
    teamA: "Uruguay", teamB: "Cape Verde", flags: { A: "uy", B: "cv" }, scoreA: 2, scoreB: 2, winner: "D", note: null },
  { id: 47, stage: "Group H · Matchday 3", date: "June 26, 2026", venue: "NRG Stadium · Houston",
    teamA: "Cape Verde", teamB: "Saudi Arabia", flags: { A: "cv", B: "sa" }, scoreA: 0, scoreB: 0, winner: "D", note: null },
  { id: 48, stage: "Group H · Matchday 3", date: "June 26, 2026", venue: "Estadio Akron · Guadalajara",
    teamA: "Uruguay", teamB: "Spain", flags: { A: "uy", B: "es" }, scoreA: 0, scoreB: 1, winner: "B", note: null },

  // ---------------------------------------------------------------- GROUP I
  { id: 49, stage: "Group I · Matchday 1", date: "June 16, 2026", venue: "MetLife Stadium · New York/New Jersey",
    teamA: "France", teamB: "Senegal", flags: { A: "fr", B: "sn" }, scoreA: 3, scoreB: 1, winner: "A", note: null },
  { id: 50, stage: "Group I · Matchday 1", date: "June 16, 2026", venue: "Gillette Stadium · Boston",
    teamA: "Iraq", teamB: "Norway", flags: { A: "iq", B: "no" }, scoreA: 1, scoreB: 4, winner: "B", note: null },
  { id: 51, stage: "Group I · Matchday 2", date: "June 22, 2026", venue: "Lincoln Financial Field · Philadelphia",
    teamA: "France", teamB: "Iraq", flags: { A: "fr", B: "iq" }, scoreA: 3, scoreB: 0, winner: "A", note: null },
  { id: 52, stage: "Group I · Matchday 2", date: "June 22, 2026", venue: "MetLife Stadium · New York/New Jersey",
    teamA: "Norway", teamB: "Senegal", flags: { A: "no", B: "sn" }, scoreA: 3, scoreB: 2, winner: "A", note: null },
  { id: 53, stage: "Group I · Matchday 3", date: "June 26, 2026", venue: "Gillette Stadium · Boston",
    teamA: "Norway", teamB: "France", flags: { A: "no", B: "fr" }, scoreA: 1, scoreB: 4, winner: "B", note: null },
  { id: 54, stage: "Group I · Matchday 3", date: "June 26, 2026", venue: "BMO Field · Toronto",
    teamA: "Senegal", teamB: "Iraq", flags: { A: "sn", B: "iq" }, scoreA: 5, scoreB: 0, winner: "A", note: null },

  // ---------------------------------------------------------------- GROUP J
  { id: 55, stage: "Group J · Matchday 1", date: "June 16, 2026", venue: "AT&T Stadium · Dallas",
    teamA: "Argentina", teamB: "Algeria", flags: { A: "ar", B: "dz" }, scoreA: 3, scoreB: 0, winner: "A", note: null },
  { id: 56, stage: "Group J · Matchday 1", date: "June 16, 2026", venue: "Levi's Stadium · San Francisco Bay Area",
    teamA: "Austria", teamB: "Jordan", flags: { A: "at", B: "jo" }, scoreA: 3, scoreB: 1, winner: "A", note: null },
  { id: 57, stage: "Group J · Matchday 2", date: "June 22, 2026", venue: "AT&T Stadium · Dallas",
    teamA: "Argentina", teamB: "Austria", flags: { A: "ar", B: "at" }, scoreA: 2, scoreB: 0, winner: "A", note: null },
  { id: 58, stage: "Group J · Matchday 2", date: "June 22, 2026", venue: "Levi's Stadium · San Francisco Bay Area",
    teamA: "Jordan", teamB: "Algeria", flags: { A: "jo", B: "dz" }, scoreA: 1, scoreB: 2, winner: "B", note: null },
  { id: 59, stage: "Group J · Matchday 3", date: "June 27, 2026", venue: "AT&T Stadium · Dallas",
    teamA: "Jordan", teamB: "Argentina", flags: { A: "jo", B: "ar" }, scoreA: 1, scoreB: 3, winner: "B", note: null },
  { id: 60, stage: "Group J · Matchday 3", date: "June 27, 2026", venue: "Arrowhead Stadium · Kansas City",
    teamA: "Algeria", teamB: "Austria", flags: { A: "dz", B: "at" }, scoreA: 3, scoreB: 3, winner: "D", note: null },

  // ---------------------------------------------------------------- GROUP K
  { id: 61, stage: "Group K · Matchday 1", date: "June 17, 2026", venue: "Hard Rock Stadium · Miami",
    teamA: "Portugal", teamB: "DR Congo", flags: { A: "pt", B: "cd" }, scoreA: 1, scoreB: 1, winner: "D", note: null },
  { id: 62, stage: "Group K · Matchday 1", date: "June 17, 2026", venue: "Estadio Akron · Guadalajara",
    teamA: "Uzbekistan", teamB: "Colombia", flags: { A: "uz", B: "co" }, scoreA: 1, scoreB: 3, winner: "B", note: null },
  { id: 63, stage: "Group K · Matchday 2", date: "June 23, 2026", venue: "NRG Stadium · Houston",
    teamA: "Portugal", teamB: "Uzbekistan", flags: { A: "pt", B: "uz" }, scoreA: 5, scoreB: 0, winner: "A", note: null },
  { id: 64, stage: "Group K · Matchday 2", date: "June 23, 2026", venue: "Estadio Akron · Guadalajara",
    teamA: "Colombia", teamB: "DR Congo", flags: { A: "co", B: "cd" }, scoreA: 1, scoreB: 0, winner: "A", note: null },
  { id: 65, stage: "Group K · Matchday 3", date: "June 27, 2026", venue: "Hard Rock Stadium · Miami",
    teamA: "Colombia", teamB: "Portugal", flags: { A: "co", B: "pt" }, scoreA: 0, scoreB: 0, winner: "D", note: null },
  { id: 66, stage: "Group K · Matchday 3", date: "June 27, 2026", venue: "Mercedes-Benz Stadium · Atlanta",
    teamA: "DR Congo", teamB: "Uzbekistan", flags: { A: "cd", B: "uz" }, scoreA: 3, scoreB: 1, winner: "A", note: null },

  // ---------------------------------------------------------------- GROUP L
  { id: 67, stage: "Group L · Matchday 1", date: "June 17, 2026", venue: "Gillette Stadium · Boston",
    teamA: "England", teamB: "Croatia", flags: { A: "gb-eng", B: "hr" }, scoreA: 4, scoreB: 2, winner: "A", note: null },
  { id: 68, stage: "Group L · Matchday 1", date: "June 17, 2026", venue: "BMO Field · Toronto",
    teamA: "Ghana", teamB: "Panama", flags: { A: "gh", B: "pa" }, scoreA: 1, scoreB: 0, winner: "A", note: null },
  { id: 69, stage: "Group L · Matchday 2", date: "June 23, 2026", venue: "Gillette Stadium · Boston",
    teamA: "England", teamB: "Ghana", flags: { A: "gb-eng", B: "gh" }, scoreA: 0, scoreB: 0, winner: "D", note: null },
  { id: 70, stage: "Group L · Matchday 2", date: "June 23, 2026", venue: "BMO Field · Toronto",
    teamA: "Panama", teamB: "Croatia", flags: { A: "pa", B: "hr" }, scoreA: 0, scoreB: 1, winner: "B", note: null },
  { id: 71, stage: "Group L · Matchday 3", date: "June 27, 2026", venue: "MetLife Stadium · New York/New Jersey",
    teamA: "Panama", teamB: "England", flags: { A: "pa", B: "gb-eng" }, scoreA: 0, scoreB: 2, winner: "B", note: null },
  { id: 72, stage: "Group L · Matchday 3", date: "June 27, 2026", venue: "Lincoln Financial Field · Philadelphia",
    teamA: "Croatia", teamB: "Ghana", flags: { A: "hr", B: "gh" }, scoreA: 2, scoreB: 1, winner: "A", note: null },

  // ------------------------------------------------------------ ROUND OF 32
  { id: 73, stage: "Round of 32", date: "June 28, 2026", venue: "SoFi Stadium · Los Angeles",
    teamA: "South Africa", teamB: "Canada", flags: { A: "za", B: "ca" }, scoreA: 0, scoreB: 1, winner: "B", note: null },
  { id: 74, stage: "Round of 32", date: "June 29, 2026", venue: "Estadio BBVA · Monterrey",
    teamA: "Germany", teamB: "Paraguay", flags: { A: "de", B: "py" }, scoreA: 1, scoreB: 1, winner: "B", note: "Paraguay won on penalties, 4-3 (AET)" },
  { id: 75, stage: "Round of 32", date: "June 29, 2026", venue: "NRG Stadium · Houston",
    teamA: "Netherlands", teamB: "Morocco", flags: { A: "nl", B: "ma" }, scoreA: 1, scoreB: 1, winner: "B", note: "Morocco won on penalties, 3-2 (AET)" },
  { id: 76, stage: "Round of 32", date: "June 29, 2026", venue: "Gillette Stadium · Boston",
    teamA: "Brazil", teamB: "Japan", flags: { A: "br", B: "jp" }, scoreA: 2, scoreB: 1, winner: "A", note: null },
  { id: 77, stage: "Round of 32", date: "June 30, 2026", venue: "Estadio BBVA · Monterrey",
    teamA: "France", teamB: "Sweden", flags: { A: "fr", B: "se" }, scoreA: 3, scoreB: 0, winner: "A", note: null },
  { id: 78, stage: "Round of 32", date: "June 30, 2026", venue: "AT&T Stadium · Dallas",
    teamA: "Ivory Coast", teamB: "Norway", flags: { A: "ci", B: "no" }, scoreA: 1, scoreB: 2, winner: "B", note: null },
  { id: 79, stage: "Round of 32", date: "June 30, 2026", venue: "Estadio Azteca · Mexico City",
    teamA: "Mexico", teamB: "Ecuador", flags: { A: "mx", B: "ec" }, scoreA: 2, scoreB: 0, winner: "A", note: null },
  { id: 80, stage: "Round of 32", date: "July 1, 2026", venue: "Mercedes-Benz Stadium · Atlanta",
    teamA: "England", teamB: "DR Congo", flags: { A: "gb-eng", B: "cd" }, scoreA: 2, scoreB: 1, winner: "A", note: null },
  { id: 81, stage: "Round of 32", date: "July 1, 2026", venue: "Levi's Stadium · San Francisco Bay Area",
    teamA: "United States", teamB: "Bosnia and Herzegovina", flags: { A: "us", B: "ba" }, scoreA: 2, scoreB: 0, winner: "A", note: null },
  { id: 82, stage: "Round of 32", date: "July 1, 2026", venue: "Lumen Field · Seattle",
    teamA: "Belgium", teamB: "Senegal", flags: { A: "be", B: "sn" }, scoreA: 3, scoreB: 2, winner: "A", note: "AET" },
  { id: 83, stage: "Round of 32", date: "July 2, 2026", venue: "SoFi Stadium · Los Angeles",
    teamA: "Portugal", teamB: "Croatia", flags: { A: "pt", B: "hr" }, scoreA: 2, scoreB: 1, winner: "A", note: null },
  { id: 84, stage: "Round of 32", date: "July 2, 2026", venue: "BMO Field · Toronto",
    teamA: "Spain", teamB: "Austria", flags: { A: "es", B: "at" }, scoreA: 3, scoreB: 0, winner: "A", note: null },
  { id: 85, stage: "Round of 32", date: "July 2, 2026", venue: "BC Place · Vancouver",
    teamA: "Switzerland", teamB: "Algeria", flags: { A: "ch", B: "dz" }, scoreA: 2, scoreB: 0, winner: "A", note: null },
  { id: 86, stage: "Round of 32", date: "July 3, 2026", venue: "AT&T Stadium · Dallas",
    teamA: "Argentina", teamB: "Cape Verde", flags: { A: "ar", B: "cv" }, scoreA: 3, scoreB: 2, winner: "A", note: "AET" },
  { id: 87, stage: "Round of 32", date: "July 3, 2026", venue: "Hard Rock Stadium · Miami",
    teamA: "Colombia", teamB: "Ghana", flags: { A: "co", B: "gh" }, scoreA: 1, scoreB: 0, winner: "A", note: null },
  { id: 88, stage: "Round of 32", date: "July 3, 2026", venue: "Arrowhead Stadium · Kansas City",
    teamA: "Australia", teamB: "Egypt", flags: { A: "au", B: "eg" }, scoreA: 1, scoreB: 1, winner: "B", note: "Egypt won on penalties, 4-2 (AET)" },

  // ------------------------------------------------------------ ROUND OF 16
  { id: 89, stage: "Round of 16", date: "July 4, 2026", venue: "NRG Stadium · Houston",
    teamA: "Paraguay", teamB: "France", flags: { A: "py", B: "fr" }, scoreA: 0, scoreB: 1, winner: "B", note: null },
  { id: 90, stage: "Round of 16", date: "July 4, 2026", venue: "Lincoln Financial Field · Philadelphia",
    teamA: "Canada", teamB: "Morocco", flags: { A: "ca", B: "ma" }, scoreA: 0, scoreB: 3, winner: "B", note: null },
  { id: 91, stage: "Round of 16", date: "July 5, 2026", venue: "MetLife Stadium · New York/New Jersey",
    teamA: "Brazil", teamB: "Norway", flags: { A: "br", B: "no" }, scoreA: 1, scoreB: 2, winner: "B", note: null },
  { id: 92, stage: "Round of 16", date: "July 5, 2026", venue: "Estadio Azteca · Mexico City",
    teamA: "Mexico", teamB: "England", flags: { A: "mx", B: "gb-eng" }, scoreA: 2, scoreB: 3, winner: "B", note: null },
  { id: 93, stage: "Round of 16", date: "July 6, 2026", venue: "AT&T Stadium · Dallas",
    teamA: "Portugal", teamB: "Spain", flags: { A: "pt", B: "es" }, scoreA: 0, scoreB: 1, winner: "B", note: null },
  { id: 94, stage: "Round of 16", date: "July 6, 2026", venue: "Lumen Field · Seattle",
    teamA: "United States", teamB: "Belgium", flags: { A: "us", B: "be" }, scoreA: 1, scoreB: 4, winner: "B", note: null },
  { id: 95, stage: "Round of 16", date: "July 7, 2026", venue: "Mercedes-Benz Stadium · Atlanta",
    teamA: "Argentina", teamB: "Egypt", flags: { A: "ar", B: "eg" }, scoreA: 3, scoreB: 2, winner: "A", note: null },
  { id: 96, stage: "Round of 16", date: "July 7, 2026", venue: "BC Place · Vancouver",
    teamA: "Switzerland", teamB: "Colombia", flags: { A: "ch", B: "co" }, scoreA: 0, scoreB: 0, winner: "A", note: "Switzerland won on penalties, 4-3 (AET)" },

  // ------------------------------------------------------------ QUARTERFINALS
  { id: 97, stage: "Quarterfinal", date: "July 9, 2026", venue: "Gillette Stadium · Boston",
    teamA: "France", teamB: "Morocco", flags: { A: "fr", B: "ma" }, scoreA: 2, scoreB: 0, winner: "A", note: null },
  { id: 98, stage: "Quarterfinal", date: "July 10, 2026", venue: "SoFi Stadium · Los Angeles",
    teamA: "Spain", teamB: "Belgium", flags: { A: "es", B: "be" }, scoreA: 2, scoreB: 1, winner: "A", note: null },
  { id: 99, stage: "Quarterfinal", date: "July 11, 2026", venue: "Hard Rock Stadium · Miami",
    teamA: "Norway", teamB: "England", flags: { A: "no", B: "gb-eng" }, scoreA: 1, scoreB: 2, winner: "B", note: "AET" },
  { id: 100, stage: "Quarterfinal", date: "July 11, 2026", venue: "Arrowhead Stadium · Kansas City",
    teamA: "Argentina", teamB: "Switzerland", flags: { A: "ar", B: "ch" }, scoreA: 3, scoreB: 1, winner: "A", note: "AET" },

  // ------------------------------------------------------------ SEMIFINALS
  { id: 101, stage: "Semifinal", date: "July 14, 2026", venue: "AT&T Stadium · Dallas",
    teamA: "France", teamB: "Spain", flags: { A: "fr", B: "es" }, scoreA: 0, scoreB: 2, winner: "B", note: null },
  { id: 102, stage: "Semifinal", date: "July 15, 2026", venue: "Mercedes-Benz Stadium · Atlanta",
    teamA: "England", teamB: "Argentina", flags: { A: "gb-eng", B: "ar" }, scoreA: 1, scoreB: 2, winner: "B", note: null },

  // --------------------------------------------------------- 3RD PLACE / FINAL
  { id: 103, stage: "Third-Place Match", date: "July 18, 2026", venue: "Hard Rock Stadium · Miami",
    teamA: "France", teamB: "England", flags: { A: "fr", B: "gb-eng" }, scoreA: 4, scoreB: 6, winner: "B", note: null },
  { id: 104, stage: "Final", date: "July 19, 2026", venue: "MetLife Stadium · New York/New Jersey",
    teamA: "Spain", teamB: "Argentina", flags: { A: "es", B: "ar" }, scoreA: 1, scoreB: 0, winner: "A", note: "AET — Spain win their second World Cup title" },

]);

// Expose to the browser global scope for the other modules (no bundler in use).
if (typeof window !== "undefined") {
  window.MATCHES = MATCHES;
}
