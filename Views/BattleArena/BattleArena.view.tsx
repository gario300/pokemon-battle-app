'use client';
import { useBattleArenaController } from './BattleArena.controller';
import { PokemonCard } from '../../components/PokemonCard/PokemonCard.component';
import { ActionLog } from '../../components/ActionLog/ActionLog.component';
import { TurnTimer } from '../../components/TurnTimer/TurnTimer.component';
import { DisconnectOverlay } from '../../components/DisconnectOverlay/DisconnectOverlay.component';
import './BattleArena.styles.css';

export const BattleArenaView = () => {
  const { 
    lobby, 
    currentPlayer, 
    opponent, 
    myActivePokemon, 
    opponentActivePokemon, 
    isMyTurn, 
    attack, 
    logs,
    isActionLoading
  } = useBattleArenaController();

  if (!lobby || !currentPlayer || !opponent) return null;

  return (
    <div className="flex flex-col min-h-screen w-full px-4 py-8 relative z-10 animate-in fade-in duration-500">
      <DisconnectOverlay />
      
      <div className="w-full max-w-5xl mx-auto mb-8 text-center">
        <h1 className="font-heading text-2xl md:text-4xl text-white mb-4">
          <span className="text-primary">{currentPlayer.nickname}</span> 
          <span className="text-gray-500 mx-4 text-xl italic">VS</span> 
          <span className="text-secondary">{opponent.nickname}</span>
        </h1>
        <TurnTimer />
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-5xl mx-auto flex-1 gap-8 py-4">
        <div className="flex-1 flex justify-center w-full md:w-auto">
          {opponentActivePokemon && (
            <div className="w-full max-w-xs">
              <PokemonCard pokemon={opponentActivePokemon} isOpponent={true} isActive={true} />
            </div>
          )}
        </div>

        <div className="flex-1 flex justify-center w-full md:w-auto">
          {myActivePokemon && (
            <div className="w-full max-w-xs flex flex-col items-center">
              <PokemonCard pokemon={myActivePokemon} isActive={true} />
              <button
                onClick={attack}
                disabled={!isMyTurn || isActionLoading}
                className={`mt-6 w-full py-4 font-bold rounded-2xl transition-all font-heading text-2xl 
                  ${isMyTurn && !isActionLoading
                    ? 'bg-accent text-white hover:bg-rose-500 cursor-pointer shadow-lg hover:scale-105 active:scale-95' 
                    : 'bg-gray-800 text-gray-500 cursor-not-allowed opacity-50'
                  }`}
              >
                {isActionLoading ? 'WAIT...' : isMyTurn ? 'ATTACK!' : 'Waiting...'}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="w-full max-w-5xl mx-auto mt-auto flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="flex gap-2">
          <div className="flex gap-2">
            {currentPlayer.team.map((p, idx) => (
              idx !== currentPlayer.activePokemonIndex && (
                <div key={p.id} className={`w-12 h-12 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center ${p.isDefeated ? 'opacity-30 grayscale' : 'opacity-100'}`}>
                  <img src={p.sprite} alt={p.name} className="w-10 h-10 object-contain" />
                </div>
              )
            ))}
          </div>
        </div>
        <ActionLog logs={logs} />
      </div>
    </div>
  );
};
