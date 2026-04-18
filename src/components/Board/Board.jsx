/**
 * Board.jsx
 *
 * Renders the board image with all 21 points overlaid.
 * Receives display-ready data from useGameEngine via props.
 */

import boardImg from '../../assets/images/Board.png';
import BoardPoint from './BoardPoint.jsx';

export default function Board({
  boardPoints,
  selectedCoin,
  highlightedPositions,
  currentTurn,
  onSelectCoin,
  onMoveTo,
}) {
  return (
    <div className="relative inline-block shrink-0">
      <img
        src={boardImg}
        alt="Watermelon Chess Board"
        className="block h-auto opacity-90"
        style={{ width: 'min(88vw, 640px)' }}
        draggable={false}
      />

      {boardPoints.map((pt) => (
        <BoardPoint
          key={pt.pos}
          pos={pt.pos}
          top={pt.top}
          left={pt.left}
          occupiedBy={pt.occupiedBy}
          team={pt.team}
          isSelected={pt.occupiedBy !== null && pt.occupiedBy === selectedCoin}
          isHighlighted={highlightedPositions.has(pt.pos)}
          currentTurn={currentTurn}
          onSelect={() => pt.occupiedBy && onSelectCoin(pt.occupiedBy)}
          onMoveTo={() => onMoveTo(pt.pos)}
        />
      ))}
    </div>
  );
}
