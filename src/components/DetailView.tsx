import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchPokemonById } from '../services/api';
import { Pokemon } from '../types/Pokemon';
import './DetailView.css';

const DetailView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadPokemon = async () => {
      if (id) {
        try {
          setLoading(true);
          const data = await fetchPokemonById(parseInt(id));
          setPokemon(data);
        } catch (err) {
          console.error('Error:', err);
        } finally {
          setLoading(false);
        }
      }
    };
    loadPokemon();
  }, [id]);

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>;
  }

  if (!pokemon) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Pokemon not found</div>;
  }

  return (
    <div className="detail-view">
      <div className="nav-btns">
        <button 
          onClick={() => navigate(`/pokemon/${pokemon.id - 1}`)} 
          disabled={pokemon.id === 1}
        >
          ← Previous
        </button>
        <button 
          onClick={() => navigate(`/pokemon/${pokemon.id + 1}`)} 
          disabled={pokemon.id === 150}
        >
          Next →
        </button>
      </div>
      <div className="content">
        <img src={pokemon.image} alt={pokemon.name} />
        <div className="info">
          <h1>{pokemon.name}</h1>
          <p>#{pokemon.id}</p>
          <div className="section">
            <h3>Types</h3>
            <div className="types">
              {pokemon.types.map(t => (
                <span key={t} className={`type ${t}`}>{t}</span>
              ))}
            </div>
          </div>
          <div className="section">
            <h3>Physical</h3>
            <p>Height: {pokemon.height / 10}m</p>
            <p>Weight: {pokemon.weight / 10}kg</p>
          </div>
          <div className="section">
            <h3>Abilities</h3>
            <ul>
              {pokemon.abilities.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailView;