/**
 * useGameEngine.js
 *
 * Single hook that owns all game state and exposes a clean action API.
 * UI components call actions; they never touch game state directly.
 *
 * Key design decisions:
 *  - `lastMovedCoinRef`  → a real ref (not state) so its value is readable
 *                          inside useEffect without going stale
 *  - stateRef            → snapshot of latest committed state, used inside
 *                          the `makeMove` callback to avoid stale closures
 *  - Removal is detected in the same effect that recomputes derived state,
 *    then applied via a follow-up setState (React batches them in v18)
 */

import { useState, useEffect, useCallback, useRef } from 'react';

import { buildInitialState, getTeam, TEAMS } from '../game/initialState.js';
import {
  computeValidMoves,
  computeOpponentAdjacency,
  findCoinsToRemove,
  validateMove,
  checkWinner,
} from '../game/gameRules.js';
import { BOARD_POINTS } from '../game/boardGraph.js';

// ---------------------------------------------------------------------------
// Audio
// ---------------------------------------------------------------------------
import coinMoveSound from '../assets/sounds/CoinMove.mp3';
import invalidSound  from '../assets/sounds/InvalidMove.mp3';
import killSound     from '../assets/sounds/KillMove.mp3';
import matchWonSound from '../assets/sounds/MatchWon.mp3';

function playSound(src) {
  new Audio(src).play().catch(() => {});
}

// ---------------------------------------------------------------------------
// Board point builder
// ---------------------------------------------------------------------------

function buildBoardPoints(redPositions, bluePositions) {
  const posMap = {};
  for (const [coinId, pos] of Object.entries(redPositions))  posMap[pos] = coinId;
  for (const [coinId, pos] of Object.entries(bluePositions)) posMap[pos] = coinId;

  return BOARD_POINTS.map((pt, idx) => ({
    pos:        idx,
    top:        pt.top,
    left:       pt.left,
    occupiedBy: posMap[idx] ?? null,
    team:       posMap[idx] ? getTeam(posMap[idx]) : null,
  }));
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useGameEngine() {
  const initial = buildInitialState();

  const [redPositions,  setRedPositions]  = useState(initial.redPositions);
  const [bluePositions, setBluePositions] = useState(initial.bluePositions);

  const [validMoves,  setValidMoves]  = useState({});
  const [opponentAdj, setOpponentAdj] = useState({});
  const [boardPoints, setBoardPoints] = useState(() =>
    buildBoardPoints(initial.redPositions, initial.bluePositions)
  );

  // Turn: which team moved last (null = game just started)
  const [lastMovedTeam, setLastMovedTeam] = useState(null);

  // Separate ref so useEffect can always read the latest moved coin
  // without being listed as a dependency
  const lastMovedCoinRef = useRef(null);

  // Snapshot ref — gives makeMove access to fresh state without stale closures
  const snap = useRef({});
  snap.current = { redPositions, bluePositions, validMoves, opponentAdj, lastMovedTeam };

  // Move history (most-recent-first, capped at 4)
  const [moveHistory, setMoveHistory] = useState([]);

  // Winner
  const [winner, setWinner] = useState(null);

  // Toast
  const [toast, setToast] = useState(null);

  // Selected coin (board highlight)
  const [selectedCoin, setSelectedCoin] = useState(null);

  // ---------------------------------------------------------------------------
  // Recompute derived state & check game events whenever positions change
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const vm  = computeValidMoves(redPositions, bluePositions);
    const oa  = computeOpponentAdjacency(redPositions, bluePositions);
    const pts = buildBoardPoints(redPositions, bluePositions);

    setValidMoves(vm);
    setOpponentAdj(oa);
    setBoardPoints(pts);

    // Removal check — only after at least one move has been made
    if (lastMovedCoinRef.current !== null) {
      const toRemove = findCoinsToRemove(vm, oa, lastMovedCoinRef.current);
      if (toRemove.length > 0) {
        setRedPositions((prev) => {
          const next = { ...prev };
          toRemove.forEach((id) => delete next[id]);
          return next;
        });
        setBluePositions((prev) => {
          const next = { ...prev };
          toRemove.forEach((id) => delete next[id]);
          return next;
        });
        playSound(killSound);
        return; // winner check will happen on the next effect run (after removal)
      }
    }

    // Winner check (uses the current render's positions)
    const w = checkWinner(redPositions, bluePositions);
    if (w && !winner) {
      setWinner(w);
      playSound(matchWonSound);
    }
  }, [redPositions, bluePositions]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---------------------------------------------------------------------------
  // Actions
  // ---------------------------------------------------------------------------

  const showToast = useCallback((message) => {
    setToast({ message, key: Date.now() });
  }, []);

  const selectCoin = useCallback((coinId) => {
    setSelectedCoin((prev) => (prev === coinId ? null : coinId));
  }, []);

  const makeMove = useCallback((coinId, targetPos) => {
    const { redPositions, bluePositions, validMoves, opponentAdj } = snap.current;

    const error = validateMove(
      coinId,
      targetPos,
      redPositions,
      bluePositions,
      validMoves,
      opponentAdj
    );

    if (error) {
      playSound(invalidSound);
      showToast(error);
      return;
    }

    const team = getTeam(coinId);
    lastMovedCoinRef.current = coinId;
    playSound(coinMoveSound);

    if (team === TEAMS.RED) {
      setRedPositions((prev) => ({ ...prev, [coinId]: targetPos }));
    } else {
      setBluePositions((prev) => ({ ...prev, [coinId]: targetPos }));
    }

    setLastMovedTeam(team);
    setMoveHistory((prev) => [{ coinId, targetPos, team }, ...prev].slice(0, 4));
    setSelectedCoin(null);
  }, [showToast]);

  const resetGame = useCallback(() => {
    const s = buildInitialState();
    lastMovedCoinRef.current = null;
    setRedPositions(s.redPositions);
    setBluePositions(s.bluePositions);
    setLastMovedTeam(null);
    setMoveHistory([]);
    setWinner(null);
    setSelectedCoin(null);
    setToast(null);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  // ---------------------------------------------------------------------------
  // Derived convenience values for the UI
  // ---------------------------------------------------------------------------

  const currentTurn = lastMovedTeam === TEAMS.RED ? TEAMS.BLUE : TEAMS.RED;

  const highlightedPositions =
    selectedCoin && validMoves[selectedCoin]
      ? new Set(validMoves[selectedCoin])
      : new Set();

  return {
    // State
    redPositions,
    bluePositions,
    boardPoints,
    validMoves,
    moveHistory,
    winner,
    toast,
    selectedCoin,
    currentTurn,
    highlightedPositions,
    // Actions
    selectCoin,
    makeMove,
    resetGame,
    dismissToast,
  };
}
