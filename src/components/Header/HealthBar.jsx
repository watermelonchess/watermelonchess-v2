/**
 * HealthBar.jsx
 *
 * Tracks kills made by this team (fills up toward 3).
 * Win condition: first to cut 3 opponent coins.
 */

const TEAM_FILL = {
  red:  'bg-gradient-to-r from-red-700 to-red-500',
  blue: 'bg-gradient-to-r from-indigo-700 to-indigo-500',
};

const KILLS_TO_WIN = 3;
const STARTING_COINS = 6;

export default function HealthBar({ team, opponentCoins }) {
  const kills = STARTING_COINS - opponentCoins;
  const pct   = Math.min(100, (kills / KILLS_TO_WIN) * 100);

  return (
    <div className="flex flex-col gap-1 w-44">
      <div className="flex justify-between text-xs text-stone-400 font-mono">
        <span>{kills} / {KILLS_TO_WIN} kills</span>
      </div>
      <div className="h-3 w-full rounded-full bg-stone-700/60 overflow-hidden border border-stone-600">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-in-out ${TEAM_FILL[team]}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
