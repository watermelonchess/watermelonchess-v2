/**
 * Header.jsx
 *
 * Top bar: team names, health bars, current turn indicator.
 */

import HealthBar from './HealthBar.jsx';

const TEAM_NAME_STYLE = {
  red:  'text-red-400',
  blue: 'text-indigo-400',
};

export default function Header({ redCount, blueCount, currentTurn, names }) {
  return (
    <header className="w-full flex items-center justify-between px-6 py-3 bg-stone-900/80 border-b border-stone-700/60 backdrop-blur-sm">

      {/* Red side */}
      <div className="flex flex-col items-start gap-1">
        <span className={`text-2xl font-display tracking-wide ${TEAM_NAME_STYLE.red}`}>
          {names.red}
        </span>
        <HealthBar team="red" opponentCoins={blueCount} />
      </div>

      {/* Centre — turn badge */}
      <div className="flex flex-col items-center gap-1">
        <span className="text-stone-500 text-xs uppercase tracking-widest">Turn</span>
        <span
          className={`
            px-4 py-1 rounded-full text-sm font-bold transition-all duration-500
            ${currentTurn === 'red'
              ? 'bg-red-600/80 text-white shadow-red-900'
              : 'bg-indigo-600/80 text-white shadow-indigo-900'}
            shadow-lg
          `}
        >
          {currentTurn === 'red' ? names.red : names.blue}
        </span>
      </div>

      {/* Blue side */}
      <div className="flex flex-col items-end gap-1">
        <span className={`text-2xl font-display tracking-wide ${TEAM_NAME_STYLE.blue}`}>
          {names.blue}
        </span>
        <HealthBar team="blue" opponentCoins={redCount} />
      </div>

    </header>
  );
}
