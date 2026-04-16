'use client';
import { useLobbyController } from './Lobby.controller';
import { AlertCircle } from 'lucide-react';
import { PokemonCard } from '../../components/PokemonCard/PokemonCard.component';
import './Lobby.styles.css';

export const LobbyView = () => {
  const { 
    currentPlayer, 
    opponent, 
    nickname, 
    setNickname, 
    handleConnect, 
    assignPokemon, 
    reassignPokemon,
    setReady, 
    error, 
    clearError,
    isActionLoading
  } = useLobbyController();

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen z-10 px-4">
        <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-6 flex flex-col items-center">
          <AlertCircle className="text-red-500 w-12 h-12 mb-4" />
          <h2 className="text-red-500 font-bold mb-4">{error}</h2>
          <button onClick={clearError} className="px-6 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!currentPlayer) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-transparent z-10 px-4">
        <div className="w-full max-w-md bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 box-shadow-neon">
          <h2 className="font-heading text-3xl text-center text-secondary mb-8">Trainer Card</h2>
          <form onSubmit={handleConnect} className="space-y-6">
            <div>
              <label htmlFor="nickname" className="block text-sm font-medium text-gray-300 mb-2">
                What's your name, Trainer?
              </label>
              <input
                id="nickname"
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="w-full px-4 py-3 bg-black/30 border border-secondary/30 rounded-xl text-white focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors disabled:opacity-50"
                placeholder="Ash Ketchum"
                required
                maxLength={20}
                disabled={isActionLoading}
              />
            </div>
            <button
              type="submit"
              disabled={isActionLoading}
              className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-purple-500 transition-colors box-shadow-neon text-lg cursor-pointer disabled:bg-gray-700 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isActionLoading ? 'Connecting...' : 'Enter Lobby'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-start min-h-screen w-full z-10 px-4 pt-12">
      <h1 className="font-heading text-4xl text-primary mb-2 text-shadow-neon">Pokémon Stadium</h1>
      <div className="w-full max-w-4xl bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 flex flex-col md:flex-row gap-8 justify-between mt-8 relative overflow-hidden">
        
        <div className="flex-1 flex flex-col items-center relative z-10">
          <h2 className="font-heading text-2xl text-white mb-4">{currentPlayer.nickname} (You)</h2>
          <div className="mb-4">
            {currentPlayer.team.length === 0 ? (
              <div className="h-40 flex items-center justify-center text-gray-500 italic border border-dashed border-gray-600 rounded-xl w-64">
                No team assigned yet
              </div>
            ) : (
              <div className="flex justify-center gap-2">
                {currentPlayer.team.map((p) => (
                  <div key={p.id} className="relative">
                    <img src={p.sprite} alt={p.name} className="w-20 h-20 object-contain drop-shadow-md" />
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div className="flex flex-col gap-3 w-full max-w-xs mt-auto">
            {currentPlayer.team.length === 0 ? (
              <button 
                onClick={assignPokemon} 
                disabled={isActionLoading}
                className="w-full py-3 bg-primary/20 border border-primary text-primary rounded-xl hover:bg-primary hover:text-white transition-all cursor-pointer box-shadow-neon disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isActionLoading ? 'Assigning...' : 'Assign Team'}
              </button>
            ) : (
              <>
                <button 
                  onClick={setReady} 
                  disabled={currentPlayer.isReady || isActionLoading}
                  className={`w-full py-3 font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center ${
                    currentPlayer.isReady 
                      ? 'bg-green-500/20 border border-green-500 text-green-400 opacity-80 cursor-default' 
                      : 'bg-accent text-white hover:bg-rose-500 box-shadow-neon disabled:bg-gray-700 disabled:cursor-not-allowed'
                  }`}
                >
                  {currentPlayer.isReady ? 'Ready!' : isActionLoading ? 'Saving...' : 'Confirm Ready'}
                </button>
                
                {!currentPlayer.isReady && (
                  <button 
                    onClick={reassignPokemon} 
                    disabled={isActionLoading}
                    className="w-full py-2 text-xs text-gray-400 hover:text-white transition-colors cursor-pointer disabled:opacity-50 underline decoration-dotted underline-offset-4"
                  >
                    Not happy? Change Team
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        <div className="hidden md:flex flex-col items-center justify-center relative z-10">
          <div className="w-12 h-12 rounded-full bg-black border-2 border-white/20 flex items-center justify-center font-heading text-xl text-gray-400 italic font-bold">
            VS
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center relative z-10">
          <h2 className="font-heading text-2xl text-white mb-4">
            {opponent ? opponent.nickname : 'Waiting for opponent...'}
          </h2>
          <div className="mb-4">
            {!opponent || opponent.team.length === 0 ? (
              <div className="h-40 flex items-center justify-center text-gray-600 italic border border-dashed border-gray-700/50 rounded-xl w-64 animate-pulse">
                Waiting...
              </div>
            ) : (
              <div className="flex justify-center gap-2">
                {opponent.team.map((p) => (
                  <div key={p.id} className="relative">
                     <div className="w-20 h-20 bg-black/40 rounded-full flex items-center justify-center opacity-50">
                        ?
                     </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div className="mt-auto flex items-center justify-center h-12">
            {opponent ? (
              opponent.isReady ? (
                <span className="text-green-400 font-bold flex items-center gap-2">Ready</span>
              ) : (
                <span className="text-yellow-400 font-bold animate-pulse">Selecting team...</span>
              )
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};
