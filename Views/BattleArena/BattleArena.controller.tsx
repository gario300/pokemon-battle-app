import { useEffect, useState } from 'react';
import { useGameContext } from '../../contexts/GameContext';
import { BattleLogItem, BattleArenaController } from './BattleArena.model';

export const useBattleArenaController = (): BattleArenaController => {
  const { lobby, battleResult, sessionId, attack, resetLobby, lastTurnResult, isActionLoading } = useGameContext();
  const [logs, setLogs] = useState<BattleLogItem[]>([]);
  const [canReturnToLobby, setCanReturnToLobby] = useState(false);
  const [returnToLobbyCountdown, setReturnToLobbyCountdown] = useState(5);

  const activeLobby = battleResult || lobby;
  const isMatchFinished = !!battleResult;

  useEffect(() => {
    if (activeLobby?.status === 'battling' && logs.length === 0) {
      setLogs([{ message: 'Battle started!', timestamp: Date.now(), type: 'system' }]);
    }
  }, [activeLobby?.status, logs.length]);

  useEffect(() => {
    if (isMatchFinished) {
      setCanReturnToLobby(false);
      setReturnToLobbyCountdown(5);
      const interval = setInterval(() => {
        setReturnToLobbyCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setCanReturnToLobby(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isMatchFinished]);

  useEffect(() => {
    if (lastTurnResult && activeLobby) {
      const isMyAttack = lastTurnResult.attackerSessionId === sessionId;
      const attackerPlayer = activeLobby.players.find(p => p.sessionId === lastTurnResult.attackerSessionId);
      const defenderPlayer = activeLobby.players.find(p => p.sessionId !== lastTurnResult.attackerSessionId);
      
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
  }, [lastTurnResult, activeLobby, sessionId]);

  const currentPlayer = activeLobby?.players.find(p => p.sessionId === sessionId);
  const opponent = activeLobby?.players.find(p => p.sessionId !== sessionId);
  const isMyTurn = activeLobby?.currentTurnSessionId === sessionId;

  const myActivePokemon = currentPlayer?.team[currentPlayer.activePokemonIndex];
  const opponentActivePokemon = opponent?.team[opponent.activePokemonIndex];

  return {
    lobby,
    battleResult,
    currentPlayer,
    opponent,
    myActivePokemon,
    opponentActivePokemon,
    isMyTurn,
    isMatchFinished,
    finalWinnerSessionId: battleResult?.winnerSessionId || null,
    attack,
    resetLobby,
    logs,
    isActionLoading,
    canReturnToLobby,
    returnToLobbyCountdown
  };
};
