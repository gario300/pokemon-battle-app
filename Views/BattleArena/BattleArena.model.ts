import { Lobby, Player, Pokemon, BattleLogItem } from '../../services/socket/socket.model';

export type { BattleLogItem };

export interface BattleArenaViewProps {}

export interface BattleArenaController {
  lobby: Lobby | null;
  currentPlayer: Player | undefined;
  opponent: Player | undefined;
  myActivePokemon: Pokemon | undefined;
  opponentActivePokemon: Pokemon | undefined;
  isMyTurn: boolean;
  attack: () => void;
  logs: BattleLogItem[];
  isActionLoading: boolean;
}
