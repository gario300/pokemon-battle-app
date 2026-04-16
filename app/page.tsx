'use client';
import { GameProvider, useGameContext } from '../contexts/GameContext';
import { LoadingView } from '../Views/Loading/Loading.view';
import { LobbyView } from '../Views/Lobby/Lobby.view';
import { BattleArenaView } from '../Views/BattleArena/BattleArena.view';
import { ResultModal } from '../components/ResultModal/ResultModal.component';

const GameController = () => {
  const { isInitialized, lobby, battleResult, sessionId, resetLobby } = useGameContext();

  if (!isInitialized) return <LoadingView />;

  const showArena = lobby?.status === 'battling';
  const mainView = showArena ? <BattleArenaView /> : <LobbyView />;

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {mainView}
      
      {battleResult && (
        <ResultModal 
          battleResult={battleResult} 
          sessionId={sessionId} 
          onClose={resetLobby} 
        />
      )}
    </div>
  );
};

export default function Home() {
  return (
    <main className="flex-1 flex flex-col relative bg-background min-h-screen overflow-hidden">
      <GameProvider>
        <GameController />
      </GameProvider>
    </main>
  );
}
