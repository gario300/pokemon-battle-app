import { useGameContext } from '../../contexts/GameContext';
import { LoadingController } from './Loading.model';

export const useLoadingController = (): LoadingController => {
  const { isWakingServer, error, backendUrl } = useGameContext();

  return {
    isWakingServer,
    error,
    backendUrl
  };
};
