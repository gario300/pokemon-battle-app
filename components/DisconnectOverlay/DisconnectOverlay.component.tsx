'use client';
import { useDisconnectOverlayController } from './DisconnectOverlay.controller';
import { WifiOff } from 'lucide-react';
import './DisconnectOverlay.styles.css';

export const DisconnectOverlay = () => {
  const { isVisible, opponent } = useDisconnectOverlayController();

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-[#0F0F23] border border-accent/50 p-8 rounded-2xl flex flex-col items-center max-w-sm w-full mx-4 box-shadow-neon">
        <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-6 animate-pulse">
          <WifiOff className="text-accent w-8 h-8" />
        </div>
        <h2 className="font-heading text-2xl text-white mb-2 text-center">Connection Lost</h2>
        <p className="text-gray-400 text-center font-nunito mb-6">
          <span className="text-secondary font-bold">{opponent?.nickname || 'Opponent'}</span> has disconnected. 
        </p>
        <p className="text-xs text-gray-500 text-center">
          Waiting for reconnection... 
          <br/>The turn timer is still running.
        </p>
      </div>
    </div>
  );
};
