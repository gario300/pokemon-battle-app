'use client';
import { ResultModalProps } from './ResultModal.model';
import { useResultModalController } from './ResultModal.controller';
import { Trophy, Skull } from 'lucide-react';

export const ResultModal = ({ battleResult, sessionId, onClose }: ResultModalProps) => {
  const { countdown, canClose, handleClose } = useResultModalController(onClose);

  const isWinner = battleResult.winnerSessionId === sessionId;

  return (
    <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black/90 backdrop-blur-lg px-4 animate-in fade-in duration-300">
      <div className="bg-[#0F0F23] border border-primary/50 rounded-3xl p-12 flex flex-col items-center max-w-lg w-full text-center shadow-[0_0_50px_rgba(124,58,237,0.3)] relative overflow-hidden">
        {isWinner ? (
          <>
            <div className="absolute inset-0 bg-primary/5 animate-pulse"></div>
            <Trophy className="text-yellow-400 w-24 h-24 mb-6 mx-auto relative z-10" />
            <h1 className="font-heading text-5xl text-white mb-2 relative z-10">VICTORY!</h1>
            <p className="text-secondary font-nunito text-lg mb-8 relative z-10 text-center">You were victorious!</p>
          </>
        ) : (
          <>
            <Skull className="text-gray-500 w-24 h-24 mb-6 mx-auto relative z-10" />
            <h1 className="font-heading text-5xl text-gray-400 mb-2 relative z-10">DEFEAT</h1>
            <p className="text-gray-500 font-nunito text-lg mb-8 text-center">Better luck next time!</p>
          </>
        )}
        <p className="text-gray-400 mb-8 relative z-10">The match has concluded.</p>
        <button 
          onClick={handleClose} 
          disabled={!canClose}
          className="px-8 py-3 bg-primary text-white rounded-xl font-bold w-full max-w-xs disabled:opacity-50 transition-all active:scale-95 relative z-10 cursor-pointer shadow-lg hover:bg-purple-600"
        >
          {canClose ? 'Return to Lobby' : `Waiting (${countdown}s)`}
        </button>
      </div>
    </div>
  );
};
