import axios from 'axios';
import { Pokemon } from '../types/Pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';

interface PokemonApiResponse {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: Array<{
    type: {
      name: string;
    };
  }>;
  sprites: {
    front_default: string;
  };
  abilities: Array<{
    ability: {
      name: string;
    };
  }>;
}

interface PokemonListResponse {
  results: Array<{
    name: string;
    url: string;
  }>;
}

export const fetchPokemonList = async (): Promise<Pokemon[]> => {
  const response = await axios.get<PokemonListResponse>(`${BASE_URL}/pokemon?limit=150`);
  const detailPromises = response.data.results.map(async (p) => {
    const detail = await axios.get<PokemonApiResponse>(p.url);
    return {
      id: detail.data.id,
      name: detail.data.name,
      types: detail.data.types.map((t) => t.type.name),
      height: detail.data.height,
      weight: detail.data.weight,
      image: detail.data.sprites.front_default,
      abilities: detail.data.abilities.map((a) => a.ability.name)
    };
  });
  return await Promise.all(detailPromises);
};

export const fetchPokemonById = async (id: number): Promise<Pokemon> => {
  const response = await axios.get<PokemonApiResponse>(`${BASE_URL}/pokemon/${id}`);
  return {
    id: response.data.id,
    name: response.data.name,
    types: response.data.types.map((t) => t.type.name),
    height: response.data.height,
    weight: response.data.weight,
    image: response.data.sprites.front_default,
    abilities: response.data.abilities.map((a) => a.ability.name)
  };
};