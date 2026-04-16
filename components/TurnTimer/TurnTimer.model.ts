import { Lobby } from '../../services/socket/socket.model';

export interface TurnTimerProps {}

export interface TurnTimerController {
  lobby: Lobby | null;
  timeLeft: number;
  isActive: boolean;
  isMyTurn: boolean | undefined;
  progress: number;
  mins: string;
  secs: string;
}
