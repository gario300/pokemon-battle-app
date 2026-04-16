import { Lobby } from '../../services/socket/socket.model';

export interface ResultModalProps {
  battleResult: Lobby;
  sessionId: string;
  onClose: () => void;
}
