/**
 * LobbyScreen.jsx
 *
 * Shown before the game starts. Players enter their names.
 * Red = player 1 (Player 1 side), Blue = player 2 (Player 2 side).
 */

import { useState } from 'react';
import boardImg from '../../assets/images/Board.png';

export default function LobbyScreen({ onStart }) {
  const [redName,  setRedName]  = useState('');
  const [blueName, setBlueName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onStart({
      red:  redName.trim()  || 'Player 1',
      blue: blueName.trim() || 'Player 2',
    });
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[url('./assets/images/VintageTextured.jpg')] bg-cover bg-center bg-fixed">
      <div className="min-h-screen w-full flex items-center justify-center bg-black/55">

        <div className="flex flex-col items-center gap-8 animate-pop-in">

          {/* Board thumbnail */}
          <img
            src={boardImg}
            alt="board"
            className="w-36 h-auto opacity-60 rounded-xl"
            draggable={false}
          />

          <div className="text-center">
            <h1 className="text-5xl font-display text-stone-100 tracking-widest">
              Watermelon Chess
            </h1>
            <p className="text-stone-400 mt-2 text-sm tracking-wide">
              Enter your names to begin
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 w-80"
          >
            {/* Player 1 — Red */}
            <div className="flex flex-col gap-1">
              <label className="text-red-400 text-xs font-semibold uppercase tracking-widest">
                Player 1 · Red side
              </label>
              <input
                type="text"
                value={redName}
                onChange={(e) => setRedName(e.target.value)}
                maxLength={20}
                placeholder="Player 1"
                className="
                  bg-stone-800/80 border border-red-700/50
                  rounded-lg px-4 py-2.5 text-stone-100 text-sm
                  placeholder:text-stone-500
                  focus:outline-none focus:ring-2 focus:ring-red-500/60
                  transition-all duration-200
                "
              />
            </div>

            {/* Player 2 — Blue */}
            <div className="flex flex-col gap-1">
              <label className="text-indigo-400 text-xs font-semibold uppercase tracking-widest">
                Player 2 · Blue side
              </label>
              <input
                type="text"
                value={blueName}
                onChange={(e) => setBlueName(e.target.value)}
                maxLength={20}
                placeholder="Player 2"
                className="
                  bg-stone-800/80 border border-indigo-700/50
                  rounded-lg px-4 py-2.5 text-stone-100 text-sm
                  placeholder:text-stone-500
                  focus:outline-none focus:ring-2 focus:ring-indigo-500/60
                  transition-all duration-200
                "
              />
            </div>

            <button
              type="submit"
              className="
                mt-2 w-full py-3 rounded-xl
                bg-stone-100 hover:bg-white
                text-stone-900 font-bold text-sm tracking-wide
                transition-all duration-200 shadow-lg
              "
            >
              Start Game
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}
