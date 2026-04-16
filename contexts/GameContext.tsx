'use client';
import { createContext, useContext, useState, useEffect, ReactNode, useCallback, useRef } from 'react';
import { socketService } from '../services/socket/socket.api';
import { Lobby, TurnResult } from '../services/socket/socket.model';
import { Socket } from 'socket.io-client';
import { v4 as uuidv4 } from 'uuid';

interface GameContextType {
  backendUrl: string | null;
  sessionId: string;
  nickname: string | null;
  lobby: Lobby | null;
  battleResult: Lobby | null;
  socket: Socket | null;
  isInitialized: boolean;
  isWakingServer: boolean;
  isActionLoading: boolean;
  error: string | null;
  opponentDisconnected: boolean;
  lastTurnResult: TurnResult | null;
  connectToLobby: (nickname: string) => void;
  assignPokemon: () => void;
  reassignPokemon: () => void;
  resetLobby: () => void;
  setReady: () => void;
  attack: () => void;
  timeoutTurn: () => void;
  clearError: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [backendUrl, setBackendUrl] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string>('');
  const [nickname, setNicknameState] = useState<string | null>(null);
  const [lobby, setLobby] = useState<Lobby | null>(null);
  const [battleResult, setBattleResult] = useState<Lobby | null>(null);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isInitialized, setIsInitialized] = useState<boolean>(false);
  const [isWakingServer, setIsWakingServer] = useState<boolean>(false);
  const [isActionLoading, setIsActionLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [opponentDisconnected, setOpponentDisconnected] = useState<boolean>(false);
  const [lastTurnResult, setLastTurnResult] = useState<TurnResult | null>(null);

  const socketRef = useRef<Socket | null>(null);
  const initializedRef = useRef(false);

  const clearError = () => setError(null);

  const updateLobbyState = useCallback((data: Lobby) => {
    // 1. Capture snapshot if match just finished
    if (data.status === 'finished') {
      console.log("Match finished event received. Capturing snapshot.");
      setBattleResult(data);
    }

    setLobby(data);
    setIsActionLoading(false);
    setIsInitialized(true);

    // 2. If lobby is reset to waiting, clear battle-specific state
    if (data.status === 'waiting') {
      setLastTurnResult(null);
    }

    const storedSession = localStorage.getItem('pokemon_sessionId');
    const opponent = data.players.find(p => p.sessionId !== storedSession);
    if (opponent && opponent.isConnected) setOpponentDisconnected(false);
    else if (opponent && !opponent.isConnected) setOpponentDisconnected(true);
  }, []);

  const initSocket = useCallback(async (url: string) => {
    if (socketRef.current?.connected) return;
    setIsWakingServer(true);
    setIsActionLoading(true);

    try {
      await fetch(`${url}/health`, { mode: 'no-cors' }).catch(() => {});
      setIsWakingServer(false);

      const newSocket = socketService.connect(url);
      socketRef.current = newSocket;
      setSocket(newSocket);

      newSocket.on('connect', () => {
        setError(null);
        const storedNickname = localStorage.getItem('pokemon_nickname');
        const storedSession = localStorage.getItem('pokemon_sessionId');
        if (storedNickname && storedSession) {
          newSocket.emit('join_lobby', { sessionId: storedSession, nickname: storedNickname });
        } else {
          setIsInitialized(true);
          setIsActionLoading(false);
        }
      });

      newSocket.on('lobby_status', (data: Lobby) => updateLobbyState(data));
      newSocket.on('opponent_disconnected', () => setOpponentDisconnected(true));
      newSocket.on('opponent_reconnected', () => setOpponentDisconnected(false));
      newSocket.on('battle_start', (data: Lobby) => updateLobbyState(data));
      newSocket.on('turn_result', (data: TurnResult) => {
        setLastTurnResult(data);
        updateLobbyState(data.lobby);
      });
      newSocket.on('error', (err: { message: string }) => {
        setError(err.message);
        setIsActionLoading(false);
      });
      newSocket.on('connect_error', () => {
        setError('Server is unavailable. Please check your connection.');
        setIsActionLoading(false);
      });
    } catch (err) {
      setError('Technical initialization failed.');
      setIsActionLoading(false);
    }
  }, [updateLobbyState]);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const envUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080';
    setBackendUrl(envUrl);

    let storedSession = localStorage.getItem('pokemon_sessionId');
    if (!storedSession) {
      storedSession = uuidv4();
      localStorage.setItem('pokemon_sessionId', storedSession);
    }
    setSessionId(storedSession);

    const storedNickname = localStorage.getItem('pokemon_nickname');
    if (storedNickname) setNicknameState(storedNickname);

    initSocket(envUrl);
  }, [initSocket]);

  const connectToLobby = (name: string) => {
    if (!socketRef.current) return;
    setIsActionLoading(true);
    localStorage.setItem('pokemon_nickname', name);
    setNicknameState(name);
    socketRef.current.emit('join_lobby', { sessionId, nickname: name });
  };

  const assignPokemon = () => {
    if (socketRef.current) {
      setIsActionLoading(true);
      socketRef.current.emit('assign_pokemon', { sessionId });
    }
  };

  const reassignPokemon = () => {
    if (socketRef.current) {
      setIsActionLoading(true);
      socketRef.current.emit('reassign_pokemon', { sessionId });
    }
  };

  const resetLobby = () => {
    // CLOSE the local "photo" snapshot of the battle.
    setBattleResult(null);
    setLastTurnResult(null);
    setIsActionLoading(false);
    
    // CLEAR the local identity to force user back to the name selection screen.
    // The server is already reset to 'waiting' by now.
    localStorage.removeItem('pokemon_nickname');
    setNicknameState(null);
  };

  const setReady = () => {
    if (socketRef.current) {
      setIsActionLoading(true);
      socketRef.current.emit('ready', { sessionId });
    }
  };

  const attack = () => {
    if (socketRef.current) {
      setIsActionLoading(true);
      socketRef.current.emit('attack', { sessionId });
    }
  };

  const timeoutTurn = () => {
    if (socketRef.current && lobby?.status === 'battling') {
      // Notify server that turn expired
      socketRef.current.emit('turn_timeout', { sessionId: lobby.currentTurnSessionId });
    }
  };

  return (
    <GameContext.Provider value={{
      backendUrl, sessionId, nickname, lobby, battleResult, socket, isInitialized,
      isWakingServer, isActionLoading, connectToLobby, assignPokemon, 
      reassignPokemon, resetLobby, setReady, attack, timeoutTurn, error, clearError,
      opponentDisconnected, lastTurnResult
    }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGameContext = () => {
  const context = useContext(GameContext);
  if (context === undefined) throw new Error('useGameContext must be used within a GameProvider');
  return context;
};
