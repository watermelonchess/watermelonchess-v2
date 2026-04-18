/**
 * WinnerModal.jsx
 *
 * Full-screen overlay shown when a team wins.
 * Shows the winner image + a replay button.
 */

const WINNER_CONFIG = {
  red: {
    glow:   'shadow-red-500/40',
    btn:    'bg-red-600 hover:bg-red-500 text-white',
    border: 'border-red-600/40',
    accent: 'text-red-400',
  },
  blue: {
    glow:   'shadow-indigo-500/40',
    btn:    'bg-indigo-600 hover:bg-indigo-500 text-white',
    border: 'border-indigo-600/40',
    accent: 'text-indigo-400',
  },
};

export default function WinnerModal({ winner, names, onReset }) {
  if (!winner) return null;

  const cfg        = WINNER_CONFIG[winner];
  const winnerName = winner === 'red' ? names.red : names.blue;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div
        className={`
          relative flex flex-col items-center gap-6
          bg-stone-900 border ${cfg.border}
          rounded-2xl p-8 shadow-2xl ${cfg.glow}
          animate-pop-in
        `}
      >
        <div className="text-center">
          <p className="text-stone-400 text-sm uppercase tracking-widest">Winner</p>
          <h2 className={`text-5xl font-display mt-2 ${cfg.accent}`}>{winnerName}</h2>
        </div>

        <button
          onClick={onReset}
          className={`px-8 py-3 rounded-xl font-bold text-sm tracking-wide transition-all duration-200 ${cfg.btn}`}
        >
          Play Again
        </button>
      </div>
    </div>
  );
}
