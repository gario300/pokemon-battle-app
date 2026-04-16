import { FormEvent } from 'react';
import { Player } from '../../services/socket/socket.model';

export interface LobbyViewProps {}

export interface LobbyController {
  currentPlayer: Player | undefined;
  opponent: Player | undefined;
  nickname: string;
  setNickname: (name: string) => void;
  handleConnect: (e: FormEvent) => void;
  assignPokemon: () => void;
  reassignPokemon: () => void;
  setReady: () => void;
  error: string | null;
  clearError: () => void;
  isActionLoading: boolean;
}
