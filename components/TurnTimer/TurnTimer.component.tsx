'use client';
import { useTurnTimerController } from './TurnTimer.controller';
import './TurnTimer.styles.css';

export const TurnTimer = () => {
  const { lobby, isActive, isMyTurn, progress, mins, secs, timeLeft } = useTurnTimerController();

  if (!lobby) return null;

  return (
    <div className={`w-full max-w-md mx-auto transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
      <div className="flex justify-between items-center text-sm font-bold mb-1 px-1">
        <span className={`${isMyTurn ? 'text-primary' : 'text-gray-400'}`}>
          {isMyTurn ? 'Your Turn!' : "Opponent's Turn"}
        </span>
        <span className={`${timeLeft < 30 ? 'text-accent animate-pulse' : 'text-secondary'}`}>
          {mins}:{secs}
        </span>
      </div>
      <div className="h-2 w-full bg-black/50 rounded-full overflow-hidden border border-white/10">
        <div 
          className={`h-full transition-all duration-1000 linear ${isMyTurn ? 'bg-primary' : 'bg-secondary'} ${timeLeft < 30 ? 'bg-accent' : ''}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
