import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchPokemonList } from '../services/api';
import { Pokemon } from '../types/Pokemon';
import './GalleryView.css';

const GalleryView: React.FC = () => {
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [filteredList, setFilteredList] = useState<Pokemon[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const navigate = useNavigate();

  const types = ['fire', 'water', 'grass', 'electric', 'psychic', 'ice', 'dragon', 'dark', 'fairy', 'normal', 'fighting', 'flying', 'poison', 'ground', 'rock', 'bug', 'ghost', 'steel'];

  useEffect(() => {
    fetchPokemonList().then(data => {
      setPokemonList(data);
      setFilteredList(data);
    });
  }, []);

  useEffect(() => {
    if (selectedTypes.length === 0) {
      setFilteredList(pokemonList);
    } else {
      setFilteredList(pokemonList.filter(p => 
        p.types.some(t => selectedTypes.includes(t))
      ));
    }
  }, [selectedTypes, pokemonList]);

  const toggleType = (type: string) => {
    setSelectedTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  return (
    <div className="gallery-view">
      <h1>Pokemon Gallery</h1>
      <div className="filters">
        <h3>Filter by Type:</h3>
        <div className="type-buttons">
          {types.map(t => (
            <button
              key={t}
              className={`type-btn ${t} ${selectedTypes.includes(t) ? 'active' : ''}`}
              onClick={() => toggleType(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="gallery">
        {filteredList.map(p => (
          <div key={p.id} className="card" onClick={() => navigate(`/pokemon/${p.id}`)}>
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p>#{p.id}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryView;