import { useEffect, useState, useRef } from 'react';
import { useGameContext } from '../../contexts/GameContext';
import { TurnTimerController } from './TurnTimer.model';

export const useTurnTimerController = (): TurnTimerController => {
  const { lobby, sessionId, timeoutTurn } = useGameContext();
  const [timeLeft, setTimeLeft] = useState(60);
  const [isActive, setIsActive] = useState(false);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    if (!lobby || !lobby.turnExpiresAt || lobby.status !== 'battling') {
      setIsActive(false);
      hasTriggeredRef.current = false;
      return;
    }

    const expiresAt = new Date(lobby.turnExpiresAt).getTime();
    
    const updateTimer = () => {
      const now = new Date().getTime();
      const diff = Math.floor((expiresAt - now) / 1000);
      
      if (diff > 0) {
        setTimeLeft(diff);
        setIsActive(true);
      } else {
        setTimeLeft(0);
        setIsActive(false);
        // Any connected client can trigger the timeout logic when its local clock hits 0
        // This ensures the match ends even if the active player is disconnected
        if (!hasTriggeredRef.current) {
          hasTriggeredRef.current = true;
          timeoutTurn();
        }
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [lobby?.turnExpiresAt, lobby?.status, lobby?.currentTurnSessionId, sessionId, timeoutTurn]);

  const isMyTurn = lobby?.currentTurnSessionId === sessionId;
  const progress = (timeLeft / 60) * 100;
  
  const mins = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const secs = (timeLeft % 60).toString().padStart(2, '0');

  return {
    lobby,
    timeLeft,
    isActive,
    isMyTurn,
    progress,
    mins,
    secs
  };
};
