import { useGameContext } from '../../contexts/GameContext';
import { DisconnectOverlayController } from './DisconnectOverlay.model';

export const useDisconnectOverlayController = (): DisconnectOverlayController => {
  const { opponentDisconnected, lobby, sessionId } = useGameContext();

  const isVisible = !!(opponentDisconnected && lobby?.status !== 'finished');
  const opponent = lobby?.players.find(p => p.sessionId !== sessionId);

  return {
    isVisible,
    opponent
  };
};
