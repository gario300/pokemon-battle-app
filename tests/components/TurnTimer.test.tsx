import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useTurnTimerController } from '../../components/TurnTimer/TurnTimer.controller';
import { useGameContext } from '../../contexts/GameContext';

// Mock the context
vi.mock('../../contexts/GameContext', () => ({
  useGameContext: vi.fn(),
}));

describe('TurnTimer Logic', () => {
  const mockTimeoutTurn = vi.fn();

  beforeEach(() => {
    vi.useFakeTimers();
    mockTimeoutTurn.mockClear();
  });

  it('should call timeoutTurn exactly once when time reaches zero', () => {
    const futureDate = new Date(Date.now() + 5000); // 5 seconds from now
    
    (useGameContext as any).mockReturnValue({
      lobby: {
        status: 'battling',
        turnExpiresAt: futureDate,
        currentTurnSessionId: 'player1'
      },
      sessionId: 'player1',
      timeoutTurn: mockTimeoutTurn
    });

    renderHook(() => useTurnTimerController());

    // Advance time by 6 seconds
    act(() => {
      vi.advanceTimersByTime(6000);
    });

    expect(mockTimeoutTurn).toHaveBeenCalledTimes(1);
  });

  it('should not call timeoutTurn if battle is not active', () => {
    (useGameContext as any).mockReturnValue({
      lobby: {
        status: 'waiting',
        turnExpiresAt: new Date(Date.now() + 5000),
        currentTurnSessionId: 'player1'
      },
      sessionId: 'player1',
      timeoutTurn: mockTimeoutTurn
    });

    renderHook(() => useTurnTimerController());

    act(() => {
      vi.advanceTimersByTime(6000);
    });

    expect(mockTimeoutTurn).not.toHaveBeenCalled();
  });
});
