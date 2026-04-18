/**
 * MoveHistory.jsx
 *
 * Compact log of the last 4 moves, shown in the corner.
 */

const TEAM_COLOR = {
  red:  'text-red-400',
  blue: 'text-indigo-400',
};

export default function MoveHistory({ moveHistory, names }) {
  if (moveHistory.length === 0) return null;

  return (
    <div className="
      fixed bottom-6 right-4 z-40
      flex flex-col gap-1
      bg-stone-900/80 border border-stone-700/50
      rounded-xl px-4 py-3 backdrop-blur-sm
      min-w-[130px]
    ">
      <p className="text-stone-500 text-xs uppercase tracking-widest mb-1">Last Moves</p>
      {moveHistory.map((move, i) => (
        <div key={i} className={`text-sm font-mono font-semibold ${TEAM_COLOR[move.team]}`}>
          <span className="text-xs opacity-70">{move.team === 'red' ? names.red : names.blue}</span>
          <br />
          {move.coinId} → {move.targetPos + 1}
        </div>
      ))}
    </div>
  );
}
