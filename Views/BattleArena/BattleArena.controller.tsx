import { useEffect, useState } from 'react';
import { useGameContext } from '../../contexts/GameContext';
import { BattleLogItem, BattleArenaController } from './BattleArena.model';

export const useBattleArenaController = (): BattleArenaController => {
  const { lobby, sessionId, attack, lastTurnResult, isActionLoading } = useGameContext();
  const [logs, setLogs] = useState<BattleLogItem[]>([]);

  useEffect(() => {
    if (lobby?.status === 'battling' && logs.length === 0) {
      setLogs([{ message: 'Battle started!', timestamp: Date.now(), type: 'system' }]);
    }
  }, [lobby?.status, logs.length]);

  useEffect(() => {
    if (lastTurnResult && lobby) {
      const isMyAttack = lastTurnResult.attackerSessionId === sessionId;
      const attackerPlayer = lobby.players.find(p => p.sessionId === lastTurnResult.attackerSessionId);
      const defenderPlayer = lobby.players.find(p => p.sessionId !== lastTurnResult.attackerSessionId);
      
      if (!attackerPlayer || !defenderPlayer) return;

      const newLogs: BattleLogItem[] = [];
      const timestamp = Date.now();
      const attackerName = isMyAttack ? 'Your' : `${attackerPlayer.nickname}'s`;
      const defenderName = isMyAttack ? `${defenderPlayer.nickname}'s` : 'Your';

      const attackerPokemon = attackerPlayer.team[attackerPlayer.activePokemonIndex].name;
      const defenderPokemonName = defenderPlayer.team[lastTurnResult.newDefenderIndex !== undefined ? lastTurnResult.newDefenderIndex - 1 : defenderPlayer.activePokemonIndex]?.name || 'Pokemon';

      newLogs.push({ message: `${attackerName} ${attackerPokemon} attacked!`, timestamp, type: 'info' });
      newLogs.push({ message: `${defenderName} ${defenderPokemonName} took ${lastTurnResult.damage} damage.`, timestamp: timestamp + 1, type: 'damage' });

      if (lastTurnResult.defenderFainted) {
        newLogs.push({ message: `${defenderName} ${defenderPokemonName} fainted!`, timestamp: timestamp + 2, type: 'faint' });
        if (lastTurnResult.newDefenderIndex !== undefined) {
          const newDefender = defenderPlayer.team[lastTurnResult.newDefenderIndex];
          newLogs.push({ message: `${defenderPlayer.nickname} sent out ${newDefender.name}!`, timestamp: timestamp + 3, type: 'system' });
        }
      }
      setLogs(prev => [...prev, ...newLogs]);
    }
  }, [lastTurnResult, lobby, sessionId]);

  const currentPlayer = lobby?.players.find(p => p.sessionId === sessionId);
  const opponent = lobby?.players.find(p => p.sessionId !== sessionId);
  const isMyTurn = lobby?.currentTurnSessionId === sessionId;

  const myActivePokemon = currentPlayer?.team[currentPlayer.activePokemonIndex];
  const opponentActivePokemon = opponent?.team[opponent.activePokemonIndex];

  return {
    lobby,
    currentPlayer,
    opponent,
    myActivePokemon,
    opponentActivePokemon,
    isMyTurn,
    attack,
    logs,
    isActionLoading
  };
};
