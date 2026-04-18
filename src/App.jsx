import { useState } from 'react';

import { useGameEngine } from './hooks/useGameEngine.js';

import LobbyScreen from './components/ui/LobbyScreen.jsx';
import Header      from './components/Header/Header.jsx';
import Board       from './components/Board/Board.jsx';
import WinnerModal from './components/ui/WinnerModal.jsx';
import MoveToast   from './components/ui/MoveToast.jsx';
import MoveHistory from './components/ui/MoveHistory.jsx';

export default function App() {
  const [names, setNames] = useState(null); // null = lobby not completed yet

  const engine = useGameEngine();

  const redCount  = Object.keys(engine.redPositions).length;
  const blueCount = Object.keys(engine.bluePositions).length;

  const handleStart = (playerNames) => {
    setNames(playerNames);
    engine.resetGame();
  };

  const handlePlayAgain = () => {
    // Keep the same names, just reset the board
    engine.resetGame();
  };

  // Show lobby until names are set
  if (!names) {
    return <LobbyScreen onStart={handleStart} />;
  }

  return (
    <div className="min-h-screen w-full flex flex-col bg-[url('./assets/images/VintageTextured.jpg')] bg-cover bg-center bg-fixed">
      <div className="min-h-screen w-full flex flex-col bg-black/50">

        <Header
          redCount={redCount}
          blueCount={blueCount}
          currentTurn={engine.currentTurn}
          names={names}
        />

        <main className="flex flex-1 items-center justify-center px-4 py-6">
          <Board
            boardPoints={engine.boardPoints}
            selectedCoin={engine.selectedCoin}
            highlightedPositions={engine.highlightedPositions}
            currentTurn={engine.currentTurn}
            onSelectCoin={engine.selectCoin}
            onMoveTo={(pos) =>
              engine.selectedCoin && engine.makeMove(engine.selectedCoin, pos)
            }
          />
        </main>

        <WinnerModal
          winner={engine.winner}
          names={names}
          onReset={handlePlayAgain}
        />
        <MoveToast   toast={engine.toast}         onDismiss={engine.dismissToast} />
        <MoveHistory moveHistory={engine.moveHistory} names={names} />

      </div>
    </div>
  );
}
