/**
 * BoardPoint.jsx
 *
 * A single position on the board. Renders as a circle that:
 *  - Shows the coin label if occupied (r1, b3, …)
 *  - Glows when it's a valid move target (highlighted)
 *  - Is clickable only for the team whose turn it currently is
 *  - Dims and blocks pointer events for the inactive team's coins
 */

const TEAM_STYLES = {
  red:   'bg-red-600 border-red-400 shadow-red-500/60 text-white',
  blue:  'bg-indigo-600 border-indigo-400 shadow-indigo-500/60 text-white',
  empty: 'bg-stone-800/70 border-stone-600 text-stone-400',
};

const SELECTED_RING = {
  red:  'ring-4 ring-red-300 scale-110',
  blue: 'ring-4 ring-indigo-300 scale-110',
};

export default function BoardPoint({
  pos,
  top,
  left,
  occupiedBy,    // coinId string or null
  team,          // 'red' | 'blue' | null
  isSelected,    // this coin is currently selected
  isHighlighted, // this pos is a valid move target
  currentTurn,   // 'red' | 'blue' — whose turn it is
  onSelect,
  onMoveTo,
}) {
  const isOccupied  = occupiedBy !== null;
  // A coin is active (clickable) only when it belongs to the current turn's team
  const isActiveCoin = isOccupied && team === currentTurn;

  const handleClick = () => {
    if (isActiveCoin) onSelect?.();
    else if (isHighlighted) onMoveTo?.();
    // all other clicks silently ignored — no toast
  };

  const baseStyle = 'absolute flex items-center justify-center rounded-full border-2 transition-all duration-300 select-none';
  const sizeStyle = 'h-10 w-10';

  const colorStyle = isOccupied
    ? TEAM_STYLES[team]
    : isHighlighted
      ? 'bg-amber-400/80 border-amber-300 shadow-amber-400/70 text-stone-900 animate-pulse'
      : TEAM_STYLES.empty;

  const shadowStyle  = isOccupied ? 'shadow-lg' : isHighlighted ? 'shadow-md' : '';
  const selectedStyle = isSelected && team ? SELECTED_RING[team] : '';

  // Inactive team's coins: dimmed + no pointer
  const inactiveStyle = isOccupied && !isActiveCoin
    ? 'opacity-60 cursor-not-allowed'
    : isActiveCoin || isHighlighted
      ? 'cursor-pointer'
      : 'cursor-default';

  return (
    <div
      className={`${baseStyle} ${sizeStyle} ${colorStyle} ${shadowStyle} ${selectedStyle} ${inactiveStyle}`}
      style={{ top, left }}
      onClick={handleClick}
      title={occupiedBy ?? String(pos + 1)}
    >
      <span className="text-xs font-bold font-mono leading-none">
        {isOccupied ? occupiedBy : pos + 1}
      </span>
    </div>
  );
}
