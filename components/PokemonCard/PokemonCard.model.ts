import { Pokemon } from '../../services/socket/socket.model';

export interface PokemonCardProps {
  pokemon: Pokemon;
  isOpponent?: boolean;
  isActive?: boolean;
}
