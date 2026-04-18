/**
 * PlayerController.jsx — unified controller for one team
 *
 * Replaces the old NextmoveRed.js + NextmoveBlue.js (they were identical).
 * Shows:
 *   • Coin buttons for each piece still on the board
 *   • Available move positions once a coin is selected
 *   • "L" (locked) badge when a coin has no moves
 */

const TEAM_CONFIG = {
  red: {
    label: 'Player 1',
    coinClass:
      'bg-red-700 hover:bg-red-500 border-red-400 text-white shadow-red-900/50',
    selectedClass:
      'bg-red-400 border-red-200 text-white ring-2 ring-red-200',
    moveClass:
      'bg-stone-100 hover:bg-red-100 border-stone-300 text-stone-800',
    lockedClass:
      'bg-stone-200 border-stone-400 text-stone-500',
    turnBadge:
      'bg-red-600 text-white',
  },
  blue: {
    label: 'Player 2',
    coinClass:
      'bg-indigo-700 hover:bg-indigo-500 border-indigo-400 text-white shadow-indigo-900/50',
    selectedClass:
      'bg-indigo-400 border-indigo-200 text-white ring-2 ring-indigo-200',
    moveClass:
      'bg-stone-100 hover:bg-indigo-100 border-stone-300 text-stone-800',
    lockedClass:
      'bg-stone-200 border-stone-400 text-stone-500',
    turnBadge:
      'bg-indigo-600 text-white',
  },
};

export default function PlayerController({
  team,            // 'red' | 'blue'
  positions,       // { coinId: boardPos, … }
  validMoves,      // { coinId: number[], … }
  selectedCoin,    // currently selected coinId or null
  isMyTurn,        // boolean
  onSelectCoin,    // (coinId) => void
  onMoveTo,        // (coinId, targetPos) => void
}) {
  const cfg = TEAM_CONFIG[team];
  const coinIds = Object.keys(positions);

  return (
    <div className="flex flex-col items-center gap-4 w-36">

      {/* Turn indicator */}
      <div
        className={`text-xs font-semibold px-3 py-1 rounded-full transition-all duration-300 ${
          isMyTurn ? cfg.turnBadge : 'bg-stone-700/50 text-stone-400'
        }`}
      >
        {isMyTurn ? 'Your Turn' : 'Waiting…'}
      </div>

      {/* Coin buttons */}
      <div className="flex flex-col gap-2 w-full">
        {coinIds.map((coinId) => {
          const moves   = validMoves[coinId] ?? [];
          const isSelected = selectedCoin === coinId;

          return (
            <button
              key={coinId}
              onClick={() => onSelectCoin(coinId)}
              className={`
                w-full px-3 py-2 rounded-lg border text-sm font-bold font-mono
                shadow-md transition-all duration-200
                ${isSelected ? cfg.selectedClass : cfg.coinClass}
              `}
            >
              {coinId}
              {moves.length === 0 && (
                <span className="ml-2 text-xs opacity-70">🔒</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Available move targets — shown when a coin is selected */}
      {selectedCoin && positions[selectedCoin] !== undefined && (
        <div className="flex flex-wrap justify-center gap-2 mt-1">
          {(validMoves[selectedCoin] ?? []).length === 0 ? (
            <span
              className={`flex items-center justify-center w-9 h-9 rounded-full border text-xs font-bold ${cfg.lockedClass}`}
            >
              L
            </span>
          ) : (
            (validMoves[selectedCoin] ?? []).map((pos) => (
              <button
                key={pos}
                onClick={() => onMoveTo(selectedCoin, pos)}
                className={`
                  flex items-center justify-center w-9 h-9 rounded-full border
                  text-xs font-bold shadow transition-all duration-150
                  ${cfg.moveClass}
                `}
              >
                {pos + 1}
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
