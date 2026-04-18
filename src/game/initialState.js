/**
 * initialState.js — starting game state, no React
 *
 * Positions are 0-indexed board positions.
 * Team RED (Player 1) starts at the top, BLUE (Player 2) at the bottom.
 */

export const TEAMS = {
  RED: 'red',
  BLUE: 'blue',
};

/** Starting position map: coinId → boardPosition */
export const INITIAL_RED_POSITIONS = {
  r1: 0,
  r2: 1,
  r3: 2,
  r4: 3,
  r5: 4,
  r6: 6,
};

export const INITIAL_BLUE_POSITIONS = {
  b1: 20,
  b2: 18,
  b3: 19,
  b4: 17,
  b5: 14,
  b6: 16,
};

/** Which team each coin belongs to */
export function getTeam(coinId) {
  return coinId[0] === 'r' ? TEAMS.RED : TEAMS.BLUE;
}

/** Deep clone positions to avoid mutation */
export function clonePositions(positions) {
  return { ...positions };
}

export function buildInitialState() {
  return {
    redPositions: clonePositions(INITIAL_RED_POSITIONS),
    bluePositions: clonePositions(INITIAL_BLUE_POSITIONS),
  };
}
