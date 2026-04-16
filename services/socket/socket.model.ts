export interface PokemonStats {
  hp: number;
  attack: number;
  defense: number;
  speed: number;
}

export interface Pokemon {
  id: number;
  name: string;
  type: string[];
  stats: PokemonStats;
  currentHp: number;
  sprite: string;
  isDefeated: boolean;
}

export interface Player {
  sessionId: string;
  socketId: string;
  nickname: string;
  isConnected: boolean;
  team: Pokemon[];
  activePokemonIndex: number;
  isReady: boolean;
}

export type LobbyStatus = 'waiting' | 'ready' | 'battling' | 'finished';

export interface Lobby {
  _id?: string;
  status: LobbyStatus;
  players: Player[];
  currentTurnSessionId: string | null;
  turnExpiresAt: Date | null;
  winnerSessionId: string | null;
}

export interface BattleLogItem {
  message: string;
  timestamp: number;
  type: 'info' | 'damage' | 'faint' | 'system';
}

export interface TurnResult {
  damage: number;
  defenderHpRemaining: number;
  defenderFainted: boolean;
  newDefenderIndex?: number;
  attackerSessionId: string;
  lobby: Lobby;
}
