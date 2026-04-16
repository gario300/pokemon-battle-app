import { useGameContext } from '../../contexts/GameContext';
import { useState, FormEvent } from 'react';
import { LobbyController } from './Lobby.model';

export const useLobbyController = (): LobbyController => {
  const { lobby, sessionId, connectToLobby, assignPokemon, reassignPokemon, setReady, error, clearError, isActionLoading } = useGameContext();
  const [nicknameInput, setNicknameInput] = useState('');

  const handleConnect = (e: FormEvent) => {
    e.preventDefault();
    if (nicknameInput.trim()) {
      connectToLobby(nicknameInput.trim());
    }
  };

  const currentPlayer = lobby?.players.find(p => p.sessionId === sessionId);
  const opponent = lobby?.players.find(p => p.sessionId !== sessionId);

  return {
    currentPlayer,
    opponent,
    nickname: nicknameInput,
    setNickname: setNicknameInput,
    handleConnect,
    assignPokemon,
    reassignPokemon,
    setReady,
    error,
    clearError,
    isActionLoading
  };
};
