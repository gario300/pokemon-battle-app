import { PokemonCardProps } from './PokemonCard.model';
import './PokemonCard.styles.css';

export const PokemonCard = ({ pokemon, isOpponent = false, isActive = false }: PokemonCardProps) => {
  return (
    <div className={`
      relative bg-black/40 border rounded-2xl p-4 overflow-hidden transition-all duration-300
      ${isActive ? (isOpponent ? 'border-secondary/50 box-shadow-neon' : 'border-primary box-shadow-neon scale-105 z-10') : 'border-white/10 opacity-70'}
      ${pokemon.isDefeated ? 'grayscale opacity-30 grayscale-100' : ''}
    `}>
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-heading font-bold text-lg text-white truncate max-w-[120px]">{pokemon.name}</h3>
        <span className="text-xs bg-white/10 px-2 py-1 rounded text-gray-300">Lv.50</span>
      </div>
      
      <div className="flex justify-center my-4 relative h-24">
        {/* Glow effect behind sprite */}
        {isActive && !pokemon.isDefeated && (
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full blur-xl ${isOpponent ? 'bg-secondary/30' : 'bg-primary/40'}`}></div>
        )}
        <img 
          src={pokemon.sprite} 
          alt={pokemon.name} 
          className={`w-24 h-24 object-contain relative z-10 ${isOpponent ? '' : 'scale-x-[-1]'} ${isActive && !pokemon.isDefeated ? 'animate-bounce-slow' : ''}`}
        />
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-xs text-gray-400 font-bold">
          <span>HP</span>
          <span className={`${pokemon.currentHp < pokemon.stats.hp * 0.3 ? 'text-red-400' : 'text-green-400'}`}>
            {Math.ceil(pokemon.currentHp)} / {pokemon.stats.hp}
          </span>
        </div>
        <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-500 ease-out ${
              pokemon.currentHp < pokemon.stats.hp * 0.3 ? 'bg-red-500' : 
              pokemon.currentHp < pokemon.stats.hp * 0.5 ? 'bg-yellow-400' : 'bg-green-500'
            }`}
            style={{ width: `${Math.max(0, (pokemon.currentHp / pokemon.stats.hp) * 100)}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};
