/**
 * gameRules.js — all game logic as pure functions, no React
 *
 * Key concepts:
 *  - occupiedSet: Set of board positions currently taken (any team)
 *  - validMoves[coinId]: array of positions that coin can legally move to
 *  - opponentAdjacency[coinId]: array of opponent positions adjacent to this coin
 */

import { ADJACENCY } from './boardGraph.js';
import { TEAMS, getTeam } from './initialState.js';

// ---------------------------------------------------------------------------
// Position helpers
// ---------------------------------------------------------------------------

/** Get the current board position of a coin */
export function getPosition(coinId, redPositions, bluePositions) {
  if (redPositions[coinId] !== undefined) return redPositions[coinId];
  if (bluePositions[coinId] !== undefined) return bluePositions[coinId];
  return null;
}

/** Build a Set of all occupied positions */
export function buildOccupiedSet(redPositions, bluePositions) {
  return new Set([
    ...Object.values(redPositions),
    ...Object.values(bluePositions),
  ]);
}

// ---------------------------------------------------------------------------
// Valid moves
// ---------------------------------------------------------------------------

/**
 * Compute valid moves for every coin.
 * A move is valid if the target position is adjacent AND unoccupied.
 */
export function computeValidMoves(redPositions, bluePositions) {
  const occupied = buildOccupiedSet(redPositions, bluePositions);
  const validMoves = {};

  const allPositions = { ...redPositions, ...bluePositions };

  for (const coinId of Object.keys(allPositions)) {
    const pos = allPositions[coinId];
    validMoves[coinId] = ADJACENCY[pos].filter((p) => !occupied.has(p));
  }

  return validMoves;
}

// ---------------------------------------------------------------------------
// Opponent adjacency
// ---------------------------------------------------------------------------

/**
 * For each coin, compute which OPPONENT positions are adjacent to it
 * AND also occupied. These are the opponents that could potentially
 * trap this coin.
 */
export function computeOpponentAdjacency(redPositions, bluePositions) {
  const occupied = buildOccupiedSet(redPositions, bluePositions);
  const opponentAdj = {};

  for (const coinId of Object.keys(redPositions)) {
    const pos = redPositions[coinId];
    const blueSet = new Set(Object.values(bluePositions));
    opponentAdj[coinId] = ADJACENCY[pos].filter(
      (p) => occupied.has(p) && blueSet.has(p)
    );
  }

  for (const coinId of Object.keys(bluePositions)) {
    const pos = bluePositions[coinId];
    const redSet = new Set(Object.values(redPositions));
    opponentAdj[coinId] = ADJACENCY[pos].filter(
      (p) => occupied.has(p) && redSet.has(p)
    );
  }

  return opponentAdj;
}

// ---------------------------------------------------------------------------
// Removal
// ---------------------------------------------------------------------------

/**
 * A coin is removed when:
 *  1. It has zero valid moves (fully surrounded / blocked)
 *  2. At least one opponent is adjacent to it
 *  3. It was NOT the coin that just moved (can't self-trap)
 */
export function findCoinsToRemove(validMoves, opponentAdj, lastMovedCoinId) {
  const toRemove = [];
  const lastTeam = lastMovedCoinId ? getTeam(lastMovedCoinId) : null;

  for (const coinId of Object.keys(validMoves)) {
    const coinTeam = getTeam(coinId);
    if (
      coinTeam !== lastTeam &&           // only the opponent can be removed
      validMoves[coinId].length === 0 &&
      opponentAdj[coinId] &&
      opponentAdj[coinId].length > 0
    ) {
      toRemove.push(coinId);
    }
  }

  return toRemove;
}

// ---------------------------------------------------------------------------
// Suicide move detection
// ---------------------------------------------------------------------------

/**
 * A move is suicidal if making it would immediately trap a teammate:
 *   - A friendly coin (not the mover) has exactly one valid move remaining
 *   - That only valid move equals the target position the mover wants to go to
 *   - The trapped teammate has an opponent adjacent to it
 *   - The mover is NOT adjacent to that teammate (edge-case exclusion)
 *
 * Additionally, if the opponent that would have been trapping the teammate
 * itself only has one valid move (to the target), the move is not suicidal.
 */
export function isSuicideMove(
  coinId,
  targetPos,
  redPositions,
  bluePositions,
  validMoves,
  opponentAdj
) {
  const myTeamPositions =
    getTeam(coinId) === TEAMS.RED ? redPositions : bluePositions;
  const myPos = myTeamPositions[coinId];

  for (const allyId of Object.keys(myTeamPositions)) {
    if (allyId === coinId) continue;

    const allyPos = myTeamPositions[allyId];
    const allyAdjacentToMover = ADJACENCY[myPos].includes(allyPos);

    // The ally must have exactly one escape and it's the spot we're moving to
    if (
      !allyAdjacentToMover &&
      validMoves[allyId] &&
      validMoves[allyId].length === 1 &&
      validMoves[allyId][0] === targetPos &&
      opponentAdj[allyId] &&
      opponentAdj[allyId].length > 0
    ) {
      // Edge case: check if the opponent adjacent to the ally itself only
      // has targetPos as its single valid move — then it's not a real suicide
      const opponentPositions =
        getTeam(coinId) === TEAMS.RED ? bluePositions : redPositions;
      let opponentEscapeBlocked = false;

      for (const oppPos of opponentAdj[allyId]) {
        const oppId = Object.keys(opponentPositions).find(
          (k) => opponentPositions[k] === oppPos
        );
        if (
          oppId &&
          validMoves[oppId] &&
          validMoves[oppId].length === 1 &&
          validMoves[oppId][0] === targetPos - 1
        ) {
          opponentEscapeBlocked = true;
          break;
        }
      }

      if (!opponentEscapeBlocked) {
        return true;
      }
    }
  }

  return false;
}

// ---------------------------------------------------------------------------
// Win condition
// ---------------------------------------------------------------------------

/**
 * A team wins when the opponent is reduced to 3 coins (from 6).
 * Returns the winning team name, or null if no winner yet.
 */
export function checkWinner(redPositions, bluePositions) {
  const redCount = Object.keys(redPositions).length;
  const blueCount = Object.keys(bluePositions).length;

  if (blueCount <= 3) return TEAMS.RED;
  if (redCount <= 3) return TEAMS.BLUE;
  return null;
}

// ---------------------------------------------------------------------------
// Move validation (combines all checks)
// ---------------------------------------------------------------------------

/**
 * Full move validation. Returns an error string or null if the move is legal.
 * Only the suicide check remains — all other invalid states are prevented
 * at the UI level (board click blocking, highlight filtering).
 */
export function validateMove(
  coinId,
  targetPos,
  redPositions,
  bluePositions,
  validMoves,
  opponentAdj
) {
  if (isSuicideMove(coinId, targetPos, redPositions, bluePositions, validMoves, opponentAdj)) {
    return 'Suicide Move — that would trap your own piece!';
  }

  return null;
}
