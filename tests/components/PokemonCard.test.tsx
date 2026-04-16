import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { PokemonCard } from '../../components/PokemonCard/PokemonCard.component';
import { Pokemon } from '../../services/socket/socket.model';

describe('PokemonCard', () => {
  const mockPokemon: Pokemon = {
    id: 1,
    name: 'Bulbasaur',
    type: ['Grass'],
    stats: { hp: 45, attack: 49, defense: 49, speed: 45 },
    currentHp: 45,
    sprite: 'sprite.png',
    isDefeated: false,
  };

  it('renders correctly with pokemon name and sprite', () => {
    render(<PokemonCard pokemon={mockPokemon} />);
    expect(screen.getByText('Bulbasaur')).toBeDefined();
    const img = screen.getByAltText('Bulbasaur');
    expect(img).toBeDefined();
    expect(img.getAttribute('src')).toBe('sprite.png');
  });

  it('renders HP correctly', () => {
    render(<PokemonCard pokemon={mockPokemon} />);
    expect(screen.getByText('45 / 45')).toBeDefined();
  });

  it('renders with defeated styling when isDefeated is true', () => {
    const defeatedPokemon = { ...mockPokemon, isDefeated: true, currentHp: 0 };
    const { container } = render(<PokemonCard pokemon={defeatedPokemon} />);
    expect(container.firstChild).toBeDefined();
    const el = container.firstChild as HTMLElement;
    expect(el.className).toContain('grayscale');
  });
});
