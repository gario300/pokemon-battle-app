'use client';
import { useLoadingController } from './Loading.controller';
import { Loader2, AlertCircle } from 'lucide-react';
import './Loading.styles.css';

export const LoadingView = () => {
  const { isWakingServer, error, backendUrl } = useLoadingController();

  return (
    <div className="flex items-center justify-center min-h-screen bg-background z-10 px-4 relative">
      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl rounded-2xl p-12 border border-white/10 box-shadow-neon flex flex-col items-center">
        <h1 className="font-heading text-3xl text-center text-primary mb-8 text-shadow-neon loading-pulse">
          Pokémon Stadium Lite
        </h1>

        {error ? (
          <div className="flex flex-col items-center animate-in fade-in duration-500">
            <AlertCircle className="text-accent w-12 h-12 mb-4" />
            <p className="text-accent text-center font-bold mb-6">{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-accent text-white rounded-xl hover:bg-rose-500 transition-colors box-shadow-neon"
            >
              Retry Connection
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <Loader2 className="w-12 h-12 text-secondary animate-spin mb-6" />
            <p className="text-gray-300 font-nunito animate-pulse text-center">
              {isWakingServer ? 'Waking up the Stadium...' : 'Synchronizing Data...'}
            </p>
            <p className="text-[10px] text-gray-500 mt-4 font-mono truncate max-w-xs opacity-50">
              Connecting to: {backendUrl}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
